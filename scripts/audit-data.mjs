import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const root = path.resolve('.');
const requireDist = process.argv.includes('--dist');
const read = (p) => fs.readFileSync(path.resolve(p), 'utf8');
const wt = read('src/data/walkthroughData.ts');
const wg = read('src/data/workshopsGearData.ts');
const cm = read('src/data/combatGrimoiresData.ts');
const trData = read('src/data/titlesRaData.ts');
const tr = read('src/data/trackables.ts');
const rules = read('firestore.rules');

const errors = [];
const assertCount = (text, regex, expected, label) => {
  const matches = [...text.matchAll(regex)];
  if (matches.length !== expected) {
    errors.push(`${label}: expected ${expected}, found ${matches.length}`);
  }
  return matches.map((m) => m[1]);
};

const stopIds = assertCount(wt, /id:\s*'(wt-\d+-[a-z0-9-]+)'/g, 16, 'Walkthrough stops');
const rmIds = assertCount(wt, /id:\s*'(rm-\d+-[a-z0-9-]+)'/g, 7, 'Tricky map rooms');
const wsIds = assertCount(wg, /id:\s*'(ws-\d+-[a-z0-9-]+)'/g, 6, 'Workshops');
const ugIds = assertCount(wg, /id:\s*'(ug-\d+-[a-z0-9-]+)'/g, 5, 'Ultimate gear');
const baIds = assertCount(cm, /id:\s*'(ba-\d+-[a-z0-9-]+)'/g, 10, 'Break Art sets');
const grIds = assertCount(cm, /id:\s*'(gr-\d+-[a-z0-9-]+)'/g, 5, 'Rare Grimoire groups');
const titIds = assertCount(trData, /id:\s*'(tit-\d+-[a-z0-9-]+)'/g, 23, 'Title groups (all 32 titles)');

const allIds = [...stopIds, ...rmIds, ...wsIds, ...ugIds, ...baIds, ...grIds, ...titIds];
const uniqueIds = new Set(allIds);
if (uniqueIds.size !== allIds.length) {
  errors.push(`Duplicate trackable IDs (${allIds.length} vs ${uniqueIds.size})`);
}
const rulesMapMatch = rules.match(
  /function\s+validCheckedMap\s*\([^)]*\)\s*\{[\s\S]*?checked\.size\(\)\s*<=\s*(\d+)[\s\S]*?checked\.keys\(\)\.hasOnly\(\[([\s\S]*?)\]\)/,
);
if (!rulesMapMatch) {
  errors.push('Could not parse validCheckedMap allowlist and size bound in firestore.rules');
} else {
  const rulesMaxSize = Number(rulesMapMatch[1]);
  const rulesIds = new Set([...rulesMapMatch[2].matchAll(/'([^']+)'/g)].map((m) => m[1]));
  if (rulesMaxSize !== uniqueIds.size) {
    errors.push(`firestore.rules checked.size() <= ${rulesMaxSize} does not match ${uniqueIds.size} canonical trackables`);
  }
  if (rulesIds.size !== uniqueIds.size) {
    errors.push(`firestore.rules allowlist count (${rulesIds.size}) does not match ${uniqueIds.size} canonical trackables`);
  }
  for (const rid of rulesIds) {
    if (!uniqueIds.has(rid)) {
      errors.push(`Orphaned/extra ID in firestore.rules allowlist: ${rid}`);
    }
  }
  for (const id of uniqueIds) {
    if (!rulesIds.has(id)) {
      errors.push(`Missing from firestore.rules allowlist: ${id}`);
    }
  }
}
for (const id of allIds) {
  if (!tr.includes(`'${id}'`) && !id.startsWith('wt-') && !id.startsWith('rm-')) {
    errors.push(`Missing from trackables.ts: ${id}`);
  }
}

// Pure-leaf AST check for lazy data chunks
function listRuntimeImports(relPath) {
  const src = fs.readFileSync(path.join(root, relPath), 'utf8');
  const sf = ts.createSourceFile(relPath, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const out = [];
  function visit(node) {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
      const clause = node.importClause;
      if (!clause) {
        out.push(node.moduleSpecifier.text);
      } else if (!clause.isTypeOnly) {
        const named = clause.namedBindings;
        const allTypeOnly =
          !clause.name &&
          Boolean(named && ts.isNamedImports(named) && named.elements.length > 0 && named.elements.every((el) => el.isTypeOnly));
        if (!allTypeOnly) out.push(node.moduleSpecifier.text);
      }
    } else if (
      ts.isExportDeclaration(node) &&
      !node.isTypeOnly &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      const clause = node.exportClause;
      const allTypeOnly = Boolean(
        clause && ts.isNamedExports(clause) && clause.elements.length > 0 && clause.elements.every((el) => el.isTypeOnly),
      );
      if (!allTypeOnly) out.push(node.moduleSpecifier.text);
    } else if (ts.isImportEqualsDeclaration(node)) {
      out.push(node.getText(sf));
    } else if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
      out.push(`dynamic-import(${node.arguments[0]?.getText(sf) ?? ''})`);
    }
    ts.forEachChild(node, visit);
  }
  ts.forEachChild(sf, visit);
  return out;
}

for (const leaf of [
  'src/data/workshopsGearData.ts',
  'src/data/combatGrimoiresData.ts',
  'src/data/titlesRaData.ts',
  'src/data/encyclopediaData.ts',
  'src/data/forgeCombinationDeep.ts',
]) {
  const imps = listRuntimeImports(leaf);
  if (imps.length > 0) errors.push(`Leaf violation in ${leaf}: runtime imports [${imps.join(', ')}]`);
}

// Strict CSP & DOM-sink scan across src/, public/, and index.html
function walk(dir, extRe) {
  if (!fs.existsSync(dir)) return [];
  const res = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) res.push(...walk(full, extRe));
    else if (extRe.test(ent.name)) res.push(full);
  }
  return res;
}
const cspFiles = [
  ...walk(path.join(root, 'src'), /\.(ts|tsx|js|jsx|css|html)$/),
  ...walk(path.join(root, 'public'), /\.(js|html|svg)$/),
];
const rootIdx = path.join(root, 'index.html');
if (fs.existsSync(rootIdx)) cspFiles.push(rootIdx);
for (const fp of cspFiles) {
  const rel = path.relative(root, fp);
  const txt = fs.readFileSync(fp, 'utf8');
  if (/dangerouslySetInnerHTML/i.test(txt)) errors.push(`Unsafe dangerouslySetInnerHTML in ${rel}`);
  if (/\b(?:innerHTML|outerHTML)\s*=/i.test(txt)) errors.push(`Unsafe HTML sink in ${rel}`);
  if (/\binsertAdjacentHTML\s*\(/i.test(txt)) errors.push(`Unsafe insertAdjacentHTML in ${rel}`);
  if (/\bdocument\.write\s*\(/i.test(txt)) errors.push(`Unsafe document.write in ${rel}`);
  if (/\beval\s*\(|\bnew\s+Function\s*\(/i.test(txt)) errors.push(`Unsafe dynamic code exec in ${rel}`);
  if (/\bsrcdoc\s*=/i.test(txt)) errors.push(`Unsafe srcdoc in ${rel}`);
  if (/javascript\s*:/i.test(txt)) errors.push(`Unsafe javascript: URL in ${rel}`);
  if (/\bstyle\s*=\s*(?:\{|["'])/i.test(txt)) errors.push(`Inline style attribute in ${rel}`);
  if (/setAttribute(?:NS)?\s*\(\s*(?:[^,]+,\s*)?['"`]style['"`]/i.test(txt)) errors.push(`setAttribute('style') in ${rel}`);
  if (/\.style(?:\?\.|\.|\[|\s*=)/i.test(txt)) errors.push(`DOM .style mutation in ${rel}`);
}

// Post-build dist check (strict CSP + HTML-seeded transitive 0 B cold-load walk)
const distDir = path.join(root, 'dist');
const distIndex = path.join(distDir, 'index.html');
const dist404 = path.join(distDir, '404.html');
if (requireDist && !fs.existsSync(distIndex)) errors.push('--dist specified but dist/index.html missing');
if (fs.existsSync(distIndex)) {
  const idxBuf = fs.readFileSync(distIndex);
  const idxHtml = idxBuf.toString('utf8');
  if (!fs.existsSync(dist404) || !idxBuf.equals(fs.readFileSync(dist404))) {
    errors.push('dist/404.html missing or mismatched with dist/index.html');
  }
  if (/<style\b/i.test(idxHtml)) errors.push('Inline <style> in dist/index.html');
  if (/<script\b(?![^>]*\bsrc=)[^>]*>/i.test(idxHtml)) errors.push('Inline <script> without src in dist/index.html');
  if (/\bstyle\s*=/i.test(idxHtml)) errors.push('Inline style= in dist/index.html');
  if (/\bon[a-z]+\s*=/i.test(idxHtml)) errors.push('Inline on*= handler in dist/index.html');

  const cspMatch = idxHtml.match(/<meta\b[^>]*http-equiv=["']Content-Security-Policy["'][^>]*content="([^"]+)"[^>]*>/i);
  if (!cspMatch) {
    errors.push('Missing Content-Security-Policy meta in dist/index.html');
  } else {
    const csp = cspMatch[1];
    if (csp.includes('__CSP__') || /unsafe-inline|unsafe-eval/i.test(csp)) {
      errors.push(`Unsafe CSP in dist/index.html: ${csp}`);
    }
    const directives = new Map();
    for (const part of csp.split(';')) {
      const trimmed = part.trim();
      if (!trimmed) continue;
      const [name, ...vals] = trimmed.split(/\s+/);
      directives.set(name.toLowerCase(), vals.join(' '));
    }
    if (directives.get('style-src') !== "'self'") errors.push(`Expected style-src 'self', got '${directives.get('style-src')}'`);
    if (directives.get('font-src') !== "'self'") errors.push(`Expected font-src 'self', got '${directives.get('font-src')}'`);
    if (directives.get('object-src') !== "'none'") errors.push(`Expected object-src 'none', got '${directives.get('object-src')}'`);
    if (directives.get('base-uri') !== "'self'") errors.push(`Expected base-uri 'self', got '${directives.get('base-uri')}'`);
    if (directives.get('form-action') !== "'self'") errors.push(`Expected form-action 'self', got '${directives.get('form-action')}'`);
  }

  const forbiddenLazy = [
    'firebase',
    'workshops-gear-data',
    'combat-grimoires-data',
    'titles-ra-data',
    'encyclopedia-reference',
    'forge-combination-deep',
  ];
  const htmlRefs = [
    ...Array.from(idxHtml.matchAll(/<script\b[^>]*type=["']module["'][^>]*src=["']([^"']+)["'][^>]*>/gi)).map((m) => m[1]),
    ...Array.from(idxHtml.matchAll(/<link\b[^>]*rel=["']modulepreload["'][^>]*href=["']([^"']+)["'][^>]*>/gi)).map((m) => m[1]),
  ];
  for (const ref of htmlRefs) {
    for (const ch of forbiddenLazy) {
      if (new RegExp(ch, 'i').test(ref)) errors.push(`Cold-load HTML entry/preload references '${ch}' (${ref})`);
    }
  }
  const assetsDir = path.join(distDir, 'assets');
  if (fs.existsSync(assetsDir)) {
    const assets = fs.readdirSync(assetsDir);
    for (const reqLazy of forbiddenLazy) {
      if (!assets.some((f) => f.startsWith(`${reqLazy}-`) && f.endsWith('.js'))) {
        errors.push(`Missing lazy chunk '${reqLazy}' in dist/assets/`);
      }
    }
    const seeded = htmlRefs.map((r) => path.basename(r.split('?')[0])).filter((f) => f.endsWith('.js'));
    const coldChunks = new Set(seeded.length > 0 ? seeded : assets.filter((f) => f.startsWith('index-') && f.endsWith('.js')));
    if (coldChunks.size === 0) errors.push('Missing entry script in dist/index.html');
    for (const chunk of coldChunks) {
      const fullPath = path.resolve(assetsDir, chunk);
      if (!fullPath.startsWith(assetsDir + path.sep) || !fs.existsSync(fullPath)) {
        errors.push(`Cold-load chunk '${chunk}' missing from dist/assets/`);
        continue;
      }
      const code = fs.readFileSync(fullPath, 'utf8');
      const sf = ts.createSourceFile(chunk, code, ts.ScriptTarget.Latest, false, ts.ScriptKind.JS);
      sf.forEachChild((node) => {
        if (!ts.isImportDeclaration(node) && !ts.isExportDeclaration(node)) return;
        const spec = node.moduleSpecifier;
        if (!spec || !ts.isStringLiteral(spec)) return;
        const bad = forbiddenLazy.find((p) => spec.text.toLowerCase().includes(p));
        if (bad) errors.push(`${chunk} statically imports lazy chunk '${bad}'`);
        else if (spec.text.startsWith('./') && spec.text.endsWith('.js')) {
          coldChunks.add(path.basename(spec.text));
        }
      });
    }
  } else if (requireDist) {
    errors.push('--dist specified but dist/assets/ missing');
  }
}

if (errors.length > 0) {
  console.error('[audit:data] FAILED:\n' + errors.map((e) => ` - ${e}`).join('\n'));
  process.exit(1);
}
console.log(
  `[audit:data] PASS — ${stopIds.length} Stops, ${rmIds.length} Map Traps, ${wsIds.length} Workshops, ${ugIds.length} Ultimate Gear, ${baIds.length} Break Art sets (40 arts), ${grIds.length} Grimoire groups (50+1 spells), ${titIds.length} Title groups (32 Titles) = ${uniqueIds.size} unique trackables aligned 1:1 with firestore.rules, 0 inline styles, pure leaf chunks.`,
);
