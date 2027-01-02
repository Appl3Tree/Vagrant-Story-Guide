import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import {
  ARMOR_UPGRADE_RECIPES,
  BLADE_DAMASCUS_FLUKES,
  BLADE_DOMINANCE_ORDER,
  buildForgeCombinationSearchDocs,
  COMBAT_DEEP_RULES,
  DEEP_FORGE_SEARCH_DOC_COUNT,
  IRON_MAIDEN_B2_ROUTES,
  IRON_MAIDEN_KEY_CHAIN,
  IRON_MAIDEN_LOW_HP_ROOMS,
  SHIELD_MATERIAL_MATRIX,
  simulateArmorMaterialCombine,
  simulateBladeMaterialCombine,
  simulateShieldMaterialCombine,
  TRAINING_DUMMIES_DATA,
  ULTIMATE_BLADE_LADDERS,
  ULTIMATE_DEFENSE_ROUTES,
} from '../src/data/forgeCombinationDeep';
import { formatSpoilerText } from '../src/lib/spoilerText';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const deepDataPath = path.resolve(__dirname, '../src/data/forgeCombinationDeep.ts');
const deepDataSource = fs.readFileSync(deepDataPath, 'utf8');

describe('forgeCombinationDeep — Pure-Leaf, Spoiler Safety & Plain 13+ Voice Invariants', () => {
  it('has ZERO runtime imports in forgeCombinationDeep.ts (pure type-only leaf)', () => {
    const sf = ts.createSourceFile(
      'forgeCombinationDeep.ts',
      deepDataSource,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TS,
    );
    const runtimeImports: string[] = [];
    const typeImports: string[] = [];

    function visit(node: ts.Node) {
      if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
        const clause = node.importClause;
        const named = clause?.namedBindings;
        const isTypeOnly =
          Boolean(clause?.isTypeOnly) ||
          Boolean(
            !clause?.name &&
              named &&
              ts.isNamedImports(named) &&
              named.elements.length > 0 &&
              named.elements.every((el) => el.isTypeOnly),
          );
        if (isTypeOnly) typeImports.push(node.moduleSpecifier.text);
        else runtimeImports.push(node.moduleSpecifier.text);
      } else if (
        ts.isExportDeclaration(node) &&
        !node.isTypeOnly &&
        node.moduleSpecifier &&
        ts.isStringLiteral(node.moduleSpecifier)
      ) {
        const clause = node.exportClause;
        const allTypeOnly = Boolean(
          clause &&
            ts.isNamedExports(clause) &&
            clause.elements.length > 0 &&
            clause.elements.every((el) => el.isTypeOnly),
        );
        if (!allTypeOnly) runtimeImports.push(node.moduleSpecifier.text);
      } else if (ts.isImportEqualsDeclaration(node)) {
        runtimeImports.push(node.getText(sf));
      } else if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
        runtimeImports.push('dynamic-import');
      }
      ts.forEachChild(node, visit);
    }
    ts.forEachChild(sf, visit);

    expect(runtimeImports).toEqual([]);
    expect(typeImports).toEqual(['../types/guide']);
  });

  it('contains zero inline styles, zero unredacted spoilers, and zero gamer slang / dev jargon', () => {
    expect(deepDataSource).not.toMatch(/\bstyle\s*=\s*\{/);
    expect(deepDataSource).not.toMatch(/\.style(?:\?\.|\.|\[|\s*=)/);
    expect(deepDataSource).not.toMatch(/dangerouslySetInnerHTML/i);

    const redactedSource = formatSpoilerText(deepDataSource, true);
    for (const secret of ['Guildenstern', 'Dark Angel', 'Asura']) {
      expect(redactedSource.toLowerCase()).not.toContain(secret.toLowerCase());
    }

    const stripIds = (v: unknown): unknown => {
      if (Array.isArray(v)) return v.map(stripIds);
      if (v && typeof v === 'object') {
        const out: Record<string, unknown> = {};
        for (const [k, val] of Object.entries(v as Record<string, unknown>)) {
          if (k === 'id' || k === 'stopId') continue;
          out[k] = stripIds(val);
        }
        return out;
      }
      return v;
    };

    const proseBlob = JSON.stringify(
      stripIds({
        ULTIMATE_BLADE_LADDERS,
        ULTIMATE_DEFENSE_ROUTES,
        TRAINING_DUMMIES_DATA,
        COMBAT_DEEP_RULES,
        IRON_MAIDEN_KEY_CHAIN,
        IRON_MAIDEN_B2_ROUTES,
        IRON_MAIDEN_LOW_HP_ROOMS,
        searchDocs: buildForgeCombinationSearchDocs(),
      }),
    );

    const devAndAcronymRe =
      /\b(canonical|telemetry|hydration|payload|monolith|ponr|qol|bis|cev|jlv|wotl|tza|tic)\b/i;
    expect(proseBlob).not.toMatch(devAndAcronymRe);

    const gamerSlangRe =
      /\b(dps|aoe|cheese|spam|spams|spamming|trivialize|trivializes|proc|procs|nuke|nukes|nuker|shred|shreds|melt|melts|stunlock|burst|kiting|bait|snipe|sniping|one-shot|1-shot|snowball|tanking|min-max|min-maxing|power-meta|god-tier)\b/i;
    expect(proseBlob).not.toMatch(gamerSlangRe);

    // Also scan the lazy ForgeCombinationDeepPanel TSX file for strict CSP, spoiler safety & plain 13+ voice
    const panelSrc = fs.readFileSync(
      path.resolve(__dirname, '../src/components/views/ForgeCombinationDeepPanel.tsx'),
      'utf8',
    );
    expect(panelSrc).not.toMatch(/\bstyle\s*=\s*\{/);
    expect(panelSrc).not.toMatch(/\.style(?:\?\.|\.|\[|\s*=)/);
    expect(panelSrc).not.toMatch(/dangerouslySetInnerHTML/i);
    expect(panelSrc).not.toMatch(devAndAcronymRe);
    expect(panelSrc).not.toMatch(gamerSlangRe);
    const panelRedacted = formatSpoilerText(panelSrc, true);
    for (const secret of ['Guildenstern', 'Dark Angel', 'Asura']) {
      expect(panelRedacted.toLowerCase()).not.toContain(secret.toLowerCase());
    }

    // Repo-wide plain 13+ voice guard across all src/data/*.ts and src/components/**/*.tsx
    const extendedSlangRe =
      /\b(dps|aoe|cheese|spam|spams|spamming|trivialize|trivializes|proc|procs|nuke|nukes|nuker|shred|shreds|melt|melts|stunlock|burst|kiting|bait|snipe|sniping|one-shot|1-shot|snowball|tanking|min-max|min-maxing|power-meta|god-tier|1h|2h)\b|\bw\/|\bea\./i;
    function walkFiles(dir: string): string[] {
      const out: string[] = [];
      for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, ent.name);
        if (ent.isDirectory()) out.push(...walkFiles(full));
        else if (/\.(ts|tsx)$/.test(ent.name)) out.push(full);
      }
      return out;
    }
    for (const fp of [
      ...walkFiles(path.resolve(__dirname, '../src/data')),
      ...walkFiles(path.resolve(__dirname, '../src/components')),
    ]) {
      const txt = fs.readFileSync(fp, 'utf8');
      expect(txt, `slang/shorthand hit in ${path.basename(fp)}`).not.toMatch(extendedSlangRe);
    }
  });

  it('matches all 576 cells of \\MENU\\ARMOR.SYD (JTilton 4.2) and the Blade Polearm(I)+Great Sword(S) exception', () => {
    const slots = ['Helm', 'Body', 'Leg', 'Arm'] as const;
    const mats = ['Leather', 'Bronze', 'Iron', 'Hagane', 'Silver', 'Damascus'] as const;
    const mapCode: Record<string, (typeof mats)[number]> = {
      L: 'Leather', B: 'Bronze', I: 'Iron', H: 'Hagane', S: 'Silver', D: 'Damascus',
    };
    // Verbatim JTilton Section 4.2 blocks: rows = (slot2, m2), cols = 4x6 (slot1, m1)
    const rawRows: ReadonlyArray<readonly [(typeof slots)[number], (typeof mats)[number], string]> = [
      ['Helm', 'Leather',  'LBHHHHLBIHSDLBIHSDLBISSD'],
      ['Helm', 'Bronze',   'BBHHHHBBIHSDBBIHSDBBIHSD'],
      ['Helm', 'Iron',     'HHIHHIIBIHSDIBIHSDIBIHSD'],
      ['Helm', 'Hagane',   'HHHHHHBBIHSDBBIHSDBBIHSD'],
      ['Helm', 'Silver',   'HHHHSHDBIHSDBBIHSDBBIHSD'],
      ['Helm', 'Damascus', 'HHIHHDBBIHSDBBIHSDBBIHSD'],
      ['Body', 'Leather',  'LBBBBBLBHHHHLBIHSDLBIHSD'],
      ['Body', 'Bronze',   'BBBBBBBBHHHHBBIHSDBBIHSD'],
      ['Body', 'Iron',     'BIIIIIHHIHHHIBIHSDIBIHSD'],
      ['Body', 'Hagane',   'HHHHHHHHHHIHBBIHDDBBIHSD'],
      ['Body', 'Silver',   'SSSSSSHHHISHBBIHSDBBIHSD'],
      ['Body', 'Damascus', 'DDDDDDHHHHHDBBIHSDBBIHSD'],
      ['Leg',  'Leather',  'LBBBDBLBBBBBLBHHHHLBBBBS'],
      ['Leg',  'Bronze',   'BBBBBBBBBBBBBBHHHHBBBBBB'],
      ['Leg',  'Iron',     'BIIIIIBIIIIIHHIHHHBIIIII'],
      ['Leg',  'Hagane',   'HHHHHHHHHHHHHHHHSHHHHHHH'],
      ['Leg',  'Silver',   'SSSSSSSSSSSSHHHDSHSSSSSS'],
      ['Leg',  'Damascus', 'DDDDDDDDDDDDHHHHHDDDDDDD'],
      ['Arm',  'Leather',  'LBBBBBLBBBBBLBIHSDLBHBHH'],
      ['Arm',  'Bronze',   'BBBBBBBBBBBBBBIHSDBBHHHH'],
      ['Arm',  'Iron',     'BIIIIIBIIIIIIBIHSDHHIHHH'],
      ['Arm',  'Hagane',   'SHHHHHHHHHHHBBIHSDHHHHHH'],
      ['Arm',  'Silver',   'SSSSSSSSSSSSBBIHSDHHHHSH'],
      ['Arm',  'Damascus', 'DDDDDDDDDDDDSBIHSDHHIHHD'],
    ];
    let checked = 0;
    for (const [slot2, m2, rowStr] of rawRows) {
      expect(rowStr.length).toBe(24);
      for (let s1 = 0; s1 < 4; s1++) {
        for (let m1 = 0; m1 < 6; m1++) {
          const expected = mapCode[rowStr[s1 * 6 + m1]];
          const actual = simulateArmorMaterialCombine(slots[s1], mats[m1], slot2, m2).resultMaterial;
          expect(actual, `${mats[m1]} ${slots[s1]} (S1) + ${m2} ${slot2} (S2)`).toBe(expected);
          checked++;
        }
      }
    }
    expect(checked).toBe(576);

    // Key disc-exact blade & workshop checks
    expect(simulateBladeMaterialCombine('Polearm', 'Iron', 'Great Sword', 'Silver').resultMaterial).toBe('Silver');
    expect(simulateBladeMaterialCombine('Sword', 'Bronze', 'Sword', 'Bronze').requiredWorkshop).toContain('Magic Hammer');

    // Iron Maiden B1 key chain door accuracy
    const steel = IRON_MAIDEN_KEY_CHAIN.find((k) => k.keyOrSigil === 'Steel Key');
    const plat = IRON_MAIDEN_KEY_CHAIN.find((k) => k.keyOrSigil === 'Platinum Key');
    const iron = IRON_MAIDEN_KEY_CHAIN.find((k) => k.keyOrSigil === 'Iron Key');
    expect(steel?.opensDoor).toContain('Hanging');
    expect(plat?.opensDoor).toContain('Impalement');
    expect(iron?.opensDoor).toContain('Crossroads of Rest');
  });

  it('CommandPalette spoiler-safe search probing on lazy forge docs leaks zero spoiler matches', () => {
    const docs = buildForgeCombinationSearchDocs();
    for (const probe of ['guildenstern', 'dark angel', 'asura']) {
      const hits = docs.filter((d) =>
        formatSpoilerText(`${d.title} ${d.subtitle} ${d.category} ${d.keywords}`, true)
          .toLowerCase()
          .includes(probe),
      );
      expect(hits).toEqual([]);
    }
  });
});

describe('forgeCombinationDeep — Exact .SYD Blade, Shield & Armor Combination Engines', () => {
  it('enforces all 8 strictly slot-ordered Blade -> Damascus flukes, same-type Silver+Damascus downgrade, and dominance', () => {
    expect(BLADE_DOMINANCE_ORDER).toHaveLength(9);
    expect(BLADE_DAMASCUS_FLUKES).toHaveLength(8);

    // Every single one of the 8 flukes produces Damascus in exact Slot 1 + Slot 2 order
    for (const f of BLADE_DAMASCUS_FLUKES) {
      const fwd = simulateBladeMaterialCombine(f.slot1Class, f.slot1Mat, f.slot2Class, f.slot2Mat);
      expect(fwd.resultMaterial).toBe('Damascus');
      expect(fwd.outcome).toBe('upgrade');
      expect(fwd.requiredWorkshop).toContain('Godhands');

      // Reversed order MUST NOT produce Damascus!
      const rev = simulateBladeMaterialCombine(f.slot2Class, f.slot2Mat, f.slot1Class, f.slot1Mat);
      expect(rev.resultMaterial).not.toBe('Damascus');
      expect(rev.explanation).toContain('Reversed slot order warning');
    }

    // Same-type rules: Bronze + Iron -> Hagane; Silver + Damascus -> Silver (downgrade!)
    expect(simulateBladeMaterialCombine('Sword', 'Bronze', 'Sword', 'Iron').resultMaterial).toBe('Hagane');
    const silverDam = simulateBladeMaterialCombine('Sword', 'Silver', 'Sword', 'Damascus');
    expect(silverDam.resultMaterial).toBe('Silver');
    expect(silverDam.outcome).toBe('downgrade');

    // Cross-type dominance: Heavy Mace (#1) beats Dagger (#9)
    expect(simulateBladeMaterialCombine('Heavy Mace', 'Iron', 'Dagger', 'Damascus').resultMaterial).toBe('Iron');
    expect(simulateBladeMaterialCombine('Great Sword', 'Damascus', 'Dagger', 'Bronze').resultMaterial).toBe('Damascus');
  });

  it('enforces the exact 6x6 SHIELD.SYD matrix including Bronze(S1)+Hagane(S2)=Silver and Wood+Damascus=Damascus', () => {
    // Bronze (S1) + Hagane (S2) = Silver, reverse = Hagane
    const bh = simulateShieldMaterialCombine('Bronze', 'Hagane');
    expect(bh.resultMaterial).toBe('Silver');
    expect(bh.outcome).toBe('upgrade');
    expect(simulateShieldMaterialCombine('Hagane', 'Bronze').resultMaterial).toBe('Hagane');

    // Only Wood + Damascus, Damascus + Wood, and Damascus + Damascus yield Damascus!
    const damascusPairs: string[] = [];
    for (const m1 of Object.keys(SHIELD_MATERIAL_MATRIX) as Array<keyof typeof SHIELD_MATERIAL_MATRIX>) {
      for (const m2 of Object.keys(SHIELD_MATERIAL_MATRIX[m1]) as Array<keyof typeof SHIELD_MATERIAL_MATRIX>) {
        if (simulateShieldMaterialCombine(m1, m2).resultMaterial === 'Damascus') {
          damascusPairs.push(`${m1}+${m2}`);
        }
      }
    }
    expect(damascusPairs.sort()).toEqual(['Damascus+Damascus', 'Damascus+Wood', 'Wood+Damascus']);
  });

  it('enforces exact ARMOR.SYD upgrades, morphs, same-slot downgrade traps & strict slot order', () => {
    expect(ARMOR_UPGRADE_RECIPES).toHaveLength(5);

    // Leather Helm + Hagane Arm -> Silver in EITHER order (morphs into Body)
    expect(simulateArmorMaterialCombine('Helm', 'Leather', 'Arm', 'Hagane').resultMaterial).toBe('Silver');
    expect(simulateArmorMaterialCombine('Arm', 'Hagane', 'Helm', 'Leather').resultMaterial).toBe('Silver');
    expect(simulateArmorMaterialCombine('Helm', 'Leather', 'Arm', 'Hagane').resultCategoryLabel).toBe(
      'Helm/Arm Armor (equal level → Body)',
    );

    // All 4 Damascus armor recipes strictly require exact Slot 1 + Slot 2 order
    const damRecipes = ARMOR_UPGRADE_RECIPES.filter((r) => r.resultMat === 'Damascus');
    expect(damRecipes).toHaveLength(4);
    for (const r of damRecipes) {
      expect(simulateArmorMaterialCombine(r.slot1, r.slot1Mat, r.slot2, r.slot2Mat).resultMaterial).toBe('Damascus');
      expect(simulateArmorMaterialCombine(r.slot2, r.slot2Mat, r.slot1, r.slot1Mat).resultMaterial).not.toBe('Damascus');
    }

    // Same-slot traps: Body Hagane+Silver -> Iron; Same-slot Silver+Damascus -> Hagane
    expect(simulateArmorMaterialCombine('Body', 'Hagane', 'Body', 'Silver').resultMaterial).toBe('Iron');
    expect(simulateArmorMaterialCombine('Helm', 'Silver', 'Helm', 'Damascus').resultMaterial).toBe('Hagane');
  });
});

describe('forgeCombinationDeep — Catalog Completeness & Search Docs', () => {
  it('covers all 10 weapon ladders, 4 defense routes, 7 dummies, 6 key steps, 9 B2 low-HP rooms & 16 search docs', () => {
    expect(ULTIMATE_BLADE_LADDERS).toHaveLength(10);
    expect(ULTIMATE_DEFENSE_ROUTES).toHaveLength(4);
    expect(TRAINING_DUMMIES_DATA).toHaveLength(7);
    expect(COMBAT_DEEP_RULES).toHaveLength(4);
    expect(IRON_MAIDEN_KEY_CHAIN).toHaveLength(6);
    expect(IRON_MAIDEN_B2_ROUTES).toHaveLength(3);
    expect(IRON_MAIDEN_LOW_HP_ROOMS).toHaveLength(9);

    const docs = buildForgeCombinationSearchDocs();
    expect(docs).toHaveLength(DEEP_FORGE_SEARCH_DOC_COUNT);
    const ids = new Set(docs.map((d) => d.id));
    expect(ids.size).toBe(docs.length);

    const anchors = new Set(docs.map((d) => d.stopId));
    for (const a of [
      'forge-material-sim',
      'forge-shield-armor-tables',
      'forge-blade-ladders',
      'forge-defense-routes',
      'forge-dummies-combat',
      'forge-iron-maiden',
    ]) {
      expect(anchors.has(a)).toBe(true);
    }
  });
});
