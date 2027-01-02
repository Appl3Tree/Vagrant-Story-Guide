import type { BreakArtSetEntry, RareGrimoireEntry } from '../types/guide';

export const COMBAT_FORMULAS = [
  {
    title: 'RISK System (0–100) — Accuracy, Defense & Chain Growth',
    detail: 'As RISK climbs from 0 to 100, your accuracy scales down by RISK% (AGL × (100 − RISK) / 100, rounded down) and your Defense scales as Defense × 100 / (100 + floor(RISK / 2)) — 100% at 0 RISK, falling by one-third (to 2/3) at 100 RISK. Chaining raises RISK slowly at first, then spikes fast: Hits 1–8 add +1 each (total 8); Hit 9 adds +11 (19); Hit 10 +13 (32); Hit 11 +15 (47); Hit 12 +17 (64); Hit 13 +20 (84); Hit 14 +22 (max 100), and RISK caps cleanly at 100 through 30+ chains so hitting 100 RISK on a Training Dummy will not break your streak. The upside: high RISK boosts critical hits, healing strength, and Unlock/Analyze success rates! The Chain input window is about 3 frames (~0.1 s at 30 FPS) and gets tighter after hit 15 or 16 (reported; exact per-weapon hit-by-hit frame windows are not confirmed).',
  },
  {
    title: 'Durability (DP), Phantom Points (PP) & 50% Damage Swing',
    detail: 'Attacking charges Phantom Points (PP) on your weapon, and taking hits charges PP on your shield — sheathe your weapon out of battle so PP does not drain (Crossbows only gain half the normal PP percentage). A fully charged weapon adds +100 effective Class, Element, and Type power (+25% Attack), while an empty 0-DP weapon subtracts −100 (−25% Attack, and −25 Defense on broken armor/shields) — a 50% total swing! Shield PP adds up to +25 to Defense. Phantom Pain deals your weapon’s current PP straight through enemy defense, and Phantom Shield blocks damage equal to your shield’s PP.',
  },
  {
    title: '14 Chain + 14 Defense = 28 Battle Abilities (#16 Hands of Skill)',
    detail: 'Standout Chains: Heavy Shot (+70% damage), Raging Ache (+10% of missing HP in NA/PAL, or +20% in JP), Temper (+40% damage and repairs weapon durability), Crimson Pain (+100% damage with 30% recoil), Instill (deals 10% of base damage in NA/PAL, or 10% of the enemy’s Max HP in JP, and refills weapon PP), and Phantom Pain (unlocked last after the other 13). Standout Defenses: Ward, Siphon Soul, Reflect Damage/Magic, Impact Guard, Shadow Guard, Demonscale, and Phantom Shield (unlocked last).',
  },
  {
    title: '3 Weapon Types, 6 Classes, 7 Elements & Spell Stacking Limits',
    detail: 'Every weapon hits as Blunt, Edged, or Piercing (and its Grip controls those three Type ratings). The 6 enemy Classes (Human, Beast, Undead, Phantom, Dragon, Evil) and 7 Affinities (Physical, Air↔Earth, Fire↔Water, Light↔Dark) matter four times more on Defense than on Attack, and Warlock spells ignore Class completely. Stacking limits: only 1 stat spell (Herakles, Degenerate, Enlighten, Leadbones, Curse) and 1 equipment spell (Prostasia/Tarnish overwrites Fusion/Guard!) can be active at once. Cast Magic Ward LAST (it blocks your own Heal/Fusion), and avoid socketing Manabreaker on your shield because it makes your own Heal spells miss!',
  },
];

export const BREAK_ARTS_DATA: BreakArtSetEntry[] = [
  { id: 'ba-01-dagger', weaponStyle: 'Dagger (10 / 65 / 175 / 340 kills)', artsAndKills: 'Whistle Sting · Shadoweave · Double Fang · Wyrm Scorn', tacticalNote: 'Non-cumulative physical finishing blows; costs 25/40/55/75 HP, 0 RISK.' },
  { id: 'ba-02-sword', weaponStyle: 'Sword (20 / 90 / 235 / 425)', artsAndKills: 'Rending Gale · Vile Scar · Cherry Ronde · Papillon Reel', tacticalNote: 'Rending Gale and Cherry Ronde excel for fast one-handed boss attacks.' },
  { id: 'ba-03-gsword', weaponStyle: 'Great Sword (25 / 110 / 260 / 485)', artsAndKills: 'Sunder · Thunderwave · Swallow Slash · Advent Sign', tacticalNote: 'Pair with Damascus Holy Win for massive Light and Physical strikes.' },
  { id: 'ba-04-axe-mace', weaponStyle: 'Axe / Mace — SHARED Set! (18 / 80 / 210 / 420)', artsAndKills: 'Mistral Edge · Glacial Gale · Killer Mantis · Black Nebula', tacticalNote: 'One-handed Axes and Maces share 1 set of 4 Break Arts (making 10 sets total with Bare Hands = 40!).' },
  { id: 'ba-05-gaxe', weaponStyle: 'Great Axe (20 / 100 / 245 / 465)', artsAndKills: 'Bear Claw · Accursed Umbra · Iron Ripper · Emetic Bomb', tacticalNote: 'High-multiplier heavy finishers.' },
  { id: 'ba-06-hmace', weaponStyle: 'Heavy Mace (20 / 95 / 205 / 385)', artsAndKills: 'Bonecrusher · Quickshock · Ignis Wheel · Hex Flux', tacticalNote: 'Ignis Wheel costs 55 HP and deals Blunt damage with Fire affinity.' },
  { id: 'ba-07-polearm', weaponStyle: 'Polearm (15 / 95 / 220 / 405)', artsAndKills: 'Ruination (25 HP) · Scythe Wind · Giga Tempest · Spiral Scourge', tacticalNote: 'Long reach interrupts distant boss casts cleanly.' },
  { id: 'ba-08-staff', weaponStyle: 'Staff (15 / 90 / 215 / 410)', artsAndKills: 'Sirocco · Riskbreak · Gravis Aether · Trinity Pulse', tacticalNote: 'Riskbreak slashes RISK without spending Vera items; Staff INT also powers endgame multi-target Warlock spells.' },
  { id: 'ba-09-crossbow', weaponStyle: 'Crossbow (20 / 95 / 230 / 430)', artsAndKills: 'Brimstone Hail · Heaven’s Scorn · Death Wail · Sanctus Flare', tacticalNote: 'Safe ranged attacks for Shadows and Imps (remember Crossbow PP% is halved!). NEVER use a Crossbow to cancel Final Boss Bloody Sin — two-handed weapons remove your shield; use a one-handed long-range Level 1 Break Art instead!' },
  { id: 'ba-10-unarmed', weaponStyle: 'Bare Hands — 10th Set! (30 / 105 / 250 / 460)', artsAndKills: 'Lotus Palm · Vertigo · Vermillion Aura · Retribution', tacticalNote: 'Required for Title #15 Hands of Might (all 40 Break Arts) & Title #32!' },
];

export const RARE_GRIMOIRES_DATA: RareGrimoireEntry[] = [
  { id: 'gr-01-banish', spellAndGrimoire: 'Banish (Grimoire Banish)', schoolAndMp: 'Warlock (18 spells) · 25 MP', sourceAndRate: 'Harpy in Undercity East (Arms Against Invaders): ~5.1% (13/255) — the only source in the game!' },
  { id: 'gr-02-teleport', spellAndGrimoire: 'Teleportation (No Grimoire Needed)', schoolAndMp: 'Special · 15 + 4×Circles MP', sourceAndRate: 'Learned automatically when you defeat the Lich in Undercity East (Bazaar of the Bizarre).' },
  { id: 'gr-03-core-buffs', spellAndGrimoire: 'Degenerate · Prostasia · Analyze · Herakles · Magic Ward · Enlighten · Leadbones', schoolAndMp: 'Sorcerer (18 spells) · 5–15 MP', sourceAndRate: 'Guaranteed drops and chests: Minotaur (Degenerate + Heal), Golem (Prostasia), Dragon (Analyze), Grissom (Magic Ward), Harpy in Place of Free Words (Herakles), Nightstalker (Enlighten), and the Sale of the Sword chest (Leadbones).' },
  { id: 'gr-04-exorcism-eureka-curse', spellAndGrimoire: 'Exorcism · Fixate · Eureka · Curse', schoolAndMp: 'Warlock / Sorcerer · 5–22 MP', sourceAndRate: 'Exorcism: Wraith in Iron Maiden B1 The Cauldron (unlocked directly from The Keep — no Iron Key needed) · Fixate: Sanctum Alchemists’ Lab chest (needed for moving Cloudstone platforms) · Eureka: Mines B1 Miners’ Resting Hall (Unlock spell) · Curse: Quarry Companions in Arms (Gold Key + Unlock spell).' },
  { id: 'gr-05-warlock-singles', spellAndGrimoire: 'Single-Target Warlock Drops (Zephyr, Incendie, Terre, Teslae, Glace, Patire)', schoolAndMp: 'Warlock · 25–28 MP', sourceAndRate: '~3.1% (8/255) from Ghosts, Zombie Mages, Dark Eyes, and Wraiths. Total: 50 Grimoire spells (18 Warlock, 6 Shaman, 18 Sorcerer, 8 Enchanter) plus Teleportation.' },
];
