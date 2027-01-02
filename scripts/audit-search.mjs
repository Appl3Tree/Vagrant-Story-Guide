import fs from 'node:fs';
import path from 'node:path';

const read = (p) => fs.readFileSync(path.resolve(p), 'utf8');
const corpus = [
  read('src/data/walkthroughData.ts'),
  read('src/data/workshopsGearData.ts'),
  read('src/data/forgeCombinationDeep.ts'),
  read('src/data/combatGrimoiresData.ts'),
  read('src/data/titlesRaData.ts'),
  read('src/data/encyclopediaData.ts'),
].join('\n').toLowerCase();

const probes = [
  '361',
  '52',
  'rood inverse',
  'godhands',
  'metal works',
  'holy win',
  'excalibur',
  'arturos',
  'rhomphaia',
  'hand of light',
  'riskbreak',
  'teleportation',
  'banish',
  'the strappado',
  'marlene’s ring',
  'grand master breaker',
  'retroachievements',
  'slus-01040',
  'raging ache',
  'wanderer of the wyrding',
  'dread shield',
  'brandestoc',
  'destroyer',
  'manabreaker',
  'tormentum insomniae',
  'worker’s breakroom',
];

const missing = probes.filter((p) => !corpus.includes(p));
if (missing.length > 0) {
  console.error('[audit:search] FAILED — missing probes:', missing);
  process.exit(1);
}

const appSrc = read('src/App.tsx');
const trackSrc = read('src/data/trackables.ts');
const forbidden = [
  'workshopsGearData',
  'combatGrimoiresData',
  'titlesRaData',
  'encyclopediaData',
  'forgeCombinationDeep',
];
const leaks = forbidden.filter((f) => appSrc.includes(f) || trackSrc.includes(f));
if (leaks.length > 0) {
  console.error('[audit:search] FAILED — eager import of lazy chunks in App/trackables:', leaks);
  process.exit(1);
}

const distAssets = path.resolve('dist/assets');
if (fs.existsSync(distAssets)) {
  const indexFile = fs.readdirSync(distAssets).find((f) => f.startsWith('index-') && f.endsWith('.js'));
  if (indexFile) {
    const bundle = fs.readFileSync(path.join(distAssets, indexFile), 'utf8');
    const staticImports = [...bundle.matchAll(/import\s*(?:[^;"']*from\s*)?["']\.\/([^"']+)["']/g)].map((m) => m[1]);
    const badStatic = staticImports.filter((f) =>
      /^(firebase|workshops-gear-data|combat-grimoires-data|titles-ra-data|encyclopedia-reference|forge-combination-deep)-/.test(f),
    );
    if (badStatic.length > 0) {
      console.error('[audit:search] FAILED — static eager import in dist index bundle:', badStatic);
      process.exit(1);
    }
  }
}

console.log(`[audit:search] PASS — all ${probes.length} search probes present & all 5 lazy chunks + firebase isolated.`);
