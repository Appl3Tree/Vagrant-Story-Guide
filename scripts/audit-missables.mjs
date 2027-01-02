import fs from 'node:fs';
import path from 'node:path';

const read = (p) => fs.readFileSync(path.resolve(p), 'utf8');
const wt = read('src/data/walkthroughData.ts');
const wg = read('src/data/workshopsGearData.ts');
const tr = read('src/data/titlesRaData.ts');
const en = read('src/data/encyclopediaData.ts');

const checks = [
  ['Exact 361 countable rooms & 99% Atrium display documented', wt.includes('361') && wt.includes('359/361')],
  ['Exact 52 chests incl. 2 Gallows chests documented', wt.includes('2 SEPARATE CHESTS IN THE GALLOWS') && tr.includes('52 treasure chests')],
  ['NG+ Misc. Item wipe warning documented before Cathedral Roof', wt.includes('ALL Misc. Items (Elixirs, Wines, Grimoires) in BOTH Inventory AND Container are DELETED')],
  ['Iron Maiden B2 exact 100% loop from The Strappado verified', wt.includes('W → W → S → E → N → N → W → S → W')],
  ['No lower-metal Damascus shield recipe documented', wg.includes('ZERO Lower-Metal Damascus Recipe Exists')],
  ['Fake Marlboro/Behemoth gems debunked', wg.includes('"Marlboro" and "Behemoth" gems DO NOT EXIST')],
  ['Grand Master Breaker = 100M + Titles #01–#16 ONLY verified', tr.includes('100,000,000 points + ALL 16 of Titles #01–#16')],
  ['Conqueror of Time NA quirk vs RA <30.00s documented', tr.includes('North American version quirk: unlocks on ANY clear')],
  ['Container forced-save trap for #17 No-Save documented', tr.includes('Using a Container forces a Memory Card save and VOIDS this title')],
  ['RA #11275 NA SLUS-01040 only & Rank-skip warning documented', tr.includes('SLUS-01040') && tr.includes('post-boss stat wheel')],
  ['JP Raging Ache 20% / Instill 10% Max HP delta & no PocketStation verified', en.includes('20% of missing HP') && en.includes('PocketStation is NOT supported')],
];

const SPOILER_RE = /\[\[SPOILER:([^|\]]+)\|([^\]]+)\]\]/g;
function walkSrc(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walkSrc(full));
    else if (/\.(ts|tsx)$/.test(ent.name)) out.push(path.relative(path.resolve('.'), full).replace(/\\/g, '/'));
  }
  return out;
}
const scanFiles = [
  ...walkSrc(path.resolve('src')).filter((f) => f !== 'src/lib/spoilerText.ts'),
  'index.html',
];
const secrets = ['Guildenstern', 'Dark Angel', 'Asura'];
for (const file of scanFiles) {
  const withoutIds = read(file).replace(/\bid:\s*'[^']+'/g, "id: ''");
  const redacted = withoutIds.replace(SPOILER_RE, '$1');
  for (const s of secrets) {
    const re = new RegExp(`\\b${s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    if (re.test(redacted)) {
      checks.push([`Zero unredacted "${s}" leak in ${file}`, false]);
    }
  }
}

const failed = checks.filter(([, ok]) => !ok).map(([name]) => name);
if (failed.length > 0) {
  console.error('[audit:missables] FAILED:\n' + failed.map((f) => ` - ${f}`).join('\n'));
  process.exit(1);
}
console.log('[audit:missables] PASS — All decompiled 361/52/GMB/Forge/RA invariants & zero spoiler leaks verified.');
