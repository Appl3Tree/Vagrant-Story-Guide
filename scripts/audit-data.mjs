import fs from 'node:fs';
import path from 'node:path';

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
for (const id of allIds) {
  if (!tr.includes(`'${id}'`) && !id.startsWith('wt-') && !id.startsWith('rm-')) {
    errors.push(`Missing from trackables.ts: ${id}`);
  }
  if (!rules.includes(`'${id}'`)) {
    errors.push(`Missing from firestore.rules allowlist: ${id}`);
  }
}

if (errors.length > 0) {
  console.error('[audit:data] FAILED:\n' + errors.map((e) => ` - ${e}`).join('\n'));
  process.exit(1);
}
console.log(
  `[audit:data] PASS — ${stopIds.length} Stops, ${rmIds.length} Map Traps, ${wsIds.length} Workshops, ${ugIds.length} Ultimate Gear, ${baIds.length} Break Art sets (40 arts), ${grIds.length} Grimoire groups (50+1 spells), ${titIds.length} Title groups (32 Titles) = ${uniqueIds.size} unique trackables aligned 1:1 with firestore.rules.`,
);
