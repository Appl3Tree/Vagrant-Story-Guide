import type { SuperbossEntry } from '../types/guide';

export const SUPERBOSSES_DATA: SuperbossEntry[] = [
  {
    id: 'vs-sb-01-guildenstern',
    name: '[[SPOILER:Cathedral Roof Final Boss|Romeo Guildenstern → Dark Angel]]',
    spoilerAlias: 'Cathedral Roof Final Boss (2 Forms)',
    location: 'Great Cathedral Roof — Dome & Paling',
    classAndDrops: 'Evil · Form 1: 540 HP / 90 MP · Form 2: 666 HP / 666 MP',
    tactics: 'Form 1: Maintain Magic Ward against Dispel & Stun Cloud; chain Body with Evil/Edged + Luft Fusion & Herakles (avoid Light/Dark weapons). Form 2: Bloody Sin is a combo Light + Dark attack — guard with Shadow Guard / Demonscale + Nightkiller & Demonia shield gems (press as camera zooms on Ashley’s face), or frame-step with L2 and cancel Bloody Sin with a 1H long-range Break Art as he passes directly overhead (NEVER use a Crossbow, which removes your shield!).',
  },
  {
    id: 'vs-sb-02-damascus-duo',
    name: 'Damascus Crab & Damascus Golem (NG+ Key Guardians)',
    location: 'Snowfly Forest East (Nature’s Womb) · Forgotten Pathway (Slaughter of the Innocent)',
    classAndDrops: 'Crab: Beast (500 HP → Platinum Key + #06) · Golem: Evil (560 HP → #05)',
    tactics: 'Damascus Crab: Blunt + Fire (Spark Fusion + Herakles). Damascus Golem: Blunt + Air (Luft Fusion + Curse). Neither drops Damascus weapons (Crab drops Platinum Key & Djinn Amber).',
  },
  {
    id: 'vs-sb-03-wyvern-dark-dragon',
    name: 'Wyvern Queen (15 INT!) & Dark Dragon',
    location: 'Iron Maiden B1 — Knotting · Iron Maiden B2 — Ordeal by Fire',
    classAndDrops: 'Wyvern Queen: Dragon (700 HP → Anemone Sigil) · Dark Dragon: Dragon (850 HP → Verbena Sigil)',
    tactics: 'Wyvern Queen infamously has 15 INT (likely dev typo for 150) — one-shot with Explosion Lv. 4! Dark Dragon: stand under head and chain Piercing + Light (Angel Pearl gems).',
  },
  {
    id: 'vs-sb-04-b2-trio',
    name: 'Ravana, Dragon Zombie & Death + Ogre Zombie (Iron Maiden B2)',
    location: 'Iron Maiden B2 — Pressing · The Saw · The Shin-Vice',
    classAndDrops: 'Ravana: Human 750 HP (Schirra, #07) · Dragon Zombie: Undead 500 HP (Marigold, #08) · Death 350 HP & Ogre Zombie 620 HP (Azalea, #09)',
    tactics: 'Ravana 6-limb weaknesses: Axe Arm Earth (Edged/Piercing), Sword Arm Water (Blunt/Piercing), Mace Arm Air (Blunt/Edged), Spear Arm Fire (Edged/Piercing), Head Light, Legs Water/Dark. Dragon Zombie: Piercing + Light to Head. Death & Ogre Zombie: Death is immune to magic & weak to Dark (Morlock Jets); keep Magic Ward up, drop Ogre Zombie first in B2 (Piercing/Fire to Body, CEV 32), OR in the Azalea Time Trial feint toward Ogre Zombie then retreat to spawn so Death warps close and chain Death’s Body (CEV 8)!',
  },
  {
    id: 'vs-sb-05-asura',
    name: '[[SPOILER:Iron Maiden B3 Superboss|Asura]] (B3 & Buffed Keep Time Trial)',
    spoilerAlias: 'Iron Maiden B3 Superboss (999 HP)',
    location: 'Iron Maiden B3 — The Iron Maiden · Keep — Wiping Blood from Blades (Tigertail)',
    classAndDrops: 'Human · 999 HP / 999 MP · B3: Tigertail Sigil + #10 · Time Trial: Marlene’s Ring (8/255)!',
    tactics: 'AI exploit: casting Leadbones or attack spells repeatedly cancels Surging Balm and traps her in a recast loop! Time Trial wears Marlene’s Ring (+20 STR, +25 all Classes/Affinities → 407 physical DEF): cast Enlighten + Frost Fusion (22 MP) + pop Mana Root → if Max MP >= 88 cast Avalanche Lv. 2 (44 MP) twice; if < 88 MP cast Avalanche Lv. 4 (60 MP) + Mana items (Water hits Sword Arm & Legs!), or use Aqua Blast / Lightning Bolt / Lv. 3 Double Fang or Swallow Slash.',
  },
];

export const VERSIONS_AND_CONTAINER_NOTES = [
  { label: 'JP (SLPS-02377) vs. NA (SLUS-01040) Balance Nerfs', detail: 'In JP, Raging Ache deals 20% of missing HP (nerfed to 10% in NA/PAL) and Instill deals 10% of enemy Max HP (nerfed to 10% of Ashley’s base damage in NA/PAL)! JP is dramatically faster/easier for bosses.' },
  { label: 'PAL 50Hz (SLES-02754/55/56) & PocketStation Myth', detail: 'PAL runs at 50 Hz with black borders and grants +2 extra frames on Chain Ability timing windows. Separate FR/DE discs exist. PocketStation is NOT supported in ANY region!' },
  { label: 'PS1 Classics (PS3/PSP/Vita) & Modern Status', detail: 'NA PSN (NTSC 60Hz, 2011), EU PSN (PAL 50Hz, 2009), JP PSN (2009). No PS4/PS5/Switch/PC remaster exists as of 2026. Copying PSP→Vita saves may require re-saving into Slot 2 first.' },
  { label: 'Container Limits & Forced-Save Quirk (rood-reverse)', detail: 'Save = 3 Memory Card blocks. Bag vs. Container caps: Weapons 8/32, Blades 16/64, Grips 16/64, Shields 8/32, Armor 16/64, Gems 48/192, Misc 64/256. Container lives on Memory Card (slow I/O, cannot craft directly from Container, and saving at a Container VOIDS Title #17 No-Save!).' },
];
