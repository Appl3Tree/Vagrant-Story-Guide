import type { BreakArtSetEntry, RareGrimoireEntry } from '../types/guide';

export const COMBAT_FORMULAS = [
  {
    title: 'RISK System (0–100) — Disc Formulas (Beamup)',
    detail: 'Accuracy = floor(AGL × (100−RISK)/100). Defense = floor((Base+Arm+Shld)/(100 + floor(RISK/2))) → at 100 RISK, Defense drops by 1/3! Chain RISK: Hits 1–8 add +1 ea. (8); Hit 9 +11 (19); Hit 10 +13 (32); Hit 11 +15 (47); Hit 12 +17 (64); Hit 13 +20 (84); Hit 14 +22 (cap 100). High RISK boosts Crits, Heal & Unlock/Analyze hit rate!',
  },
  {
    title: 'Phantom Points (PP) & Damage Math',
    detail: 'PP% = floor(100 × CurrPP/MaxPP) (HALVED for Crossbows!). Full PP adds +100 effective Class/Affinity/Type (+25% STR) to attacks, and Shield PP adds +ShldPP%/4 to Defense! Phantom Pain deals weapon PP directly ignoring Defense; Phantom Shield offsets damage equal to shield PP.',
  },
  {
    title: '14 Chain + 14 Defense = 28 Battle Abilities (#16 Hands of Skill)',
    detail: 'Key Chains: Heavy Shot (+70%), Raging Ache (+10% NA/PAL vs +20% JP missing HP!), Temper (+40% + repairs DP!), Crimson Pain (+100%, 30% recoil), Instill (+10% base NA/PAL vs 10% foe Max HP JP!), Phantom Pain (learned last after all 13!). Key Defense: Ward, Siphon Soul, Reflect Damage/Magic, Impact Guard, Shadow Guard, Demonscale, Phantom Shield (learned last!).',
  },
  {
    title: '3 Types, 6 Classes & 7 Affinities (Magic = Class 0!)',
    detail: 'Types: Blunt, Edged, Piercing (Grip determines Type rating for blade!). 6 Classes (Human, Beast, Undead, Phantom, Dragon, Evil) & 7 Affinities (Physical + Air↔Earth, Fire↔Water, Light↔Dark) have 4× stronger effect on Defense than Attack. Warlock spells use INT and set Class = 0.',
  },
];

export const BREAK_ARTS_DATA: BreakArtSetEntry[] = [
  { id: 'ba-01-dagger', weaponStyle: 'Dagger (10 / 65 / 175 / 340 kills)', artsAndKills: 'Whistle Sting · Shadoweave · Double Fang · Wyrm Scorn', tacticalNote: 'Non-cumulative physical finishing blows; costs 25/40/55/75 HP, 0 RISK.' },
  { id: 'ba-02-sword', weaponStyle: 'Sword (20 / 90 / 235 / 425)', artsAndKills: 'Rending Gale · Vile Scar · Cherry Ronde · Papillon Reel', tacticalNote: 'Rending Gale & Cherry Ronde excel for fast 1H boss sniping.' },
  { id: 'ba-03-gsword', weaponStyle: 'Great Sword (25 / 110 / 260 / 485)', artsAndKills: 'Sunder · Thunderwave · Swallow Slash · Advent Sign', tacticalNote: 'Pair with Damascus Holy Win for massive Light/Physical bursts.' },
  { id: 'ba-04-axe-mace', weaponStyle: 'Axe / Mace — SHARED Set! (18 / 80 / 210 / 420)', artsAndKills: 'Mistral Edge · Glacial Gale · Killer Mantis · Black Nebula', tacticalNote: '1H Axes and 1H Maces share 1 set of 4 Break Arts (making 10 sets total with Bare Hands = 40!).' },
  { id: 'ba-05-gaxe', weaponStyle: 'Great Axe (20 / 100 / 245 / 465)', artsAndKills: 'Bear Claw · Accursed Umbra · Iron Ripper · Emetic Bomb', tacticalNote: 'High-multiplier heavy finishers.' },
  { id: 'ba-06-hmace', weaponStyle: 'Heavy Mace (20 / 95 / 205 / 385)', artsAndKills: 'Bonecrusher · Quickshock · Ignis Wheel · Hex Flux', tacticalNote: 'Disc data confirms Ignis Wheel is Blunt type.' },
  { id: 'ba-07-polearm', weaponStyle: 'Polearm (15 / 95 / 220 / 405)', artsAndKills: 'Ruination (25 HP) · Scythe Wind · Giga Tempest · Spiral Scourge', tacticalNote: 'Long reach interrupts distant boss casts cleanly.' },
  { id: 'ba-08-staff', weaponStyle: 'Staff (15 / 90 / 215 / 410)', artsAndKills: 'Sirocco · Riskbreak · Gravis Aether · Trinity Pulse', tacticalNote: 'Riskbreak slashes RISK without spending Vera items; Staff INT also powers endgame AoE Warlock nukes.' },
  { id: 'ba-09-crossbow', weaponStyle: 'Crossbow (20 / 95 / 230 / 430)', artsAndKills: 'Brimstone Hail · Heaven’s Scorn · Death Wail · Sanctus Flare', tacticalNote: 'Safe sniping for Shadows & Imps (remember Crossbow PP% is halved!). NEVER use a Crossbow to cancel Final Boss Bloody Sin — 2H weapons remove your shield; use a 1H long-range L1 Break Art instead!' },
  { id: 'ba-10-unarmed', weaponStyle: 'Bare Hands — 10th Set! (30 / 105 / 250 / 460)', artsAndKills: 'Lotus Palm · Vertigo · Vermillion Aura · Retribution', tacticalNote: 'Required for Title #15 Hands of Might (all 40 Break Arts) & Title #32!' },
];

export const RARE_GRIMOIRES_DATA: RareGrimoireEntry[] = [
  { id: 'gr-01-banish', spellAndGrimoire: 'Banish (Grimoire Banish)', schoolAndMp: 'Warlock (18 spells) · 25 MP', sourceAndRate: 'Harpy — Undercity East (Arms Against Invaders): 13/255 (~5.10%), ONLY source!' },
  { id: 'gr-02-teleport', spellAndGrimoire: 'Teleportation (NO GRIMOIRE!)', schoolAndMp: 'Special · 15 + 4×Circles MP', sourceAndRate: 'Learned automatically by defeating the Lich in Undercity East (Bazaar of the Bizarre).' },
  { id: 'gr-03-core-buffs', spellAndGrimoire: 'Degenerate · Prostasia · Analyze · Herakles · Magic Ward · Enlighten · Leadbones', schoolAndMp: 'Sorcerer (18 spells) · 5–15 MP', sourceAndRate: 'Guaranteed drops/chests: Minotaur (Degenerate + Heal), Golem (Prostasia), Dragon (Analyze), Grissom (Magic Ward), Harpy Free Words (Herakles), Nightstalker (Enlighten), Sale of the Sword chest (Leadbones).' },
  { id: 'gr-04-exorcism-eureka-curse', spellAndGrimoire: 'Exorcism · Fixate · Eureka · Curse', schoolAndMp: 'Warlock / Sorcerer · 5–22 MP', sourceAndRate: 'Exorcism: Wraith in Iron Maiden B1 The Cauldron (unlocked from Keep — NO Iron Key needed!) · Fixate: Sanctum Alchemists’ Lab chest (essential for Cathedral Cloudstones) · Eureka: Mines B1 Miners’ Resting Hall (Unlock) · Curse: Quarry Companions in Arms (Gold Key + Unlock).' },
  { id: 'gr-05-warlock-singles', spellAndGrimoire: 'Single-Target Warlock Drops (Zephyr, Incendie, Terre, Teslae, Glace, Patir)', schoolAndMp: 'Warlock · 25–28 MP', sourceAndRate: '8/255 (~3.14%) from Ghosts, Zombie Mages, Dark Eyes & Wraiths. Total = 50 Grimoire spells (18 Warlock, 6 Shaman, 18 Sorcerer, 8 Enchanter) + Teleportation.' },
];
