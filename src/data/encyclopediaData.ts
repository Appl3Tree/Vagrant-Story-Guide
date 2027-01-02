import type { SuperbossEntry } from '../types/guide';

export const SUPERBOSSES_DATA: SuperbossEntry[] = [
  {
    id: 'vs-sb-01-guildenstern',
    name: '[[SPOILER:Cathedral Roof Final Boss|Romeo Guildenstern → Dark Angel]]',
    spoilerAlias: 'Cathedral Roof Final Boss (2 Forms)',
    location: 'Great Cathedral Roof — Dome & Paling',
    classAndDrops: 'Evil · Form 1: 540 HP / 90 MP · Form 2: 666 HP / 666 MP',
    tactics: 'Form 1: Maintain Magic Ward against Dispel & Stun Cloud; chain Body with Evil/Edged + Luft Fusion & Herakles (avoid Light/Dark weapons). Form 2: Bloody Sin is a combo Light + Dark attack — guard with Shadow Guard / Demonscale + Nightkiller & Demonia shield gems (press as camera zooms on Ashley’s face), or tap L2 to step forward frame by frame and cancel Bloody Sin with a one-handed long-range Break Art as he passes directly overhead (NEVER use a Crossbow, which removes your shield!).',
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
    tactics: 'Wyvern Queen only has 15 INT, leaving her wide open to magic — finish her in one hit with Explosion Lv. 4! Against Dark Dragon, stand under its Head and chain Piercing + Light hits (with Angel Pearl gems).',
  },
  {
    id: 'vs-sb-04-b2-trio',
    name: 'Ravana, Dragon Zombie & Death + Ogre Zombie (Iron Maiden B2)',
    location: 'Iron Maiden B2 — Pressing · The Saw · The Shin-Vice',
    classAndDrops: 'Ravana: Human 750 HP (Schirra, #07) · Dragon Zombie: Undead 500 HP (Marigold, #08) · Death 350 HP & Ogre Zombie 620 HP (Azalea, #09)',
    tactics: 'Ravana’s 6-limb weaknesses: Axe Arm Earth (Edged/Piercing), Sword Arm Water (Blunt/Piercing), Mace Arm Air (Blunt/Edged), Spear Arm Fire (Edged/Piercing), Head Light, Legs Water/Dark. For Dragon Zombie, chain Piercing + Light hits on the Head. Against Death and Ogre Zombie, Death is immune to magic and weak to Dark (slot Morlock Jets); keep Magic Ward up, drop Ogre Zombie first in B2 (Piercing/Fire to the Body, which has 32 Chain Evasion), OR in the Azalea Time Trial jog toward Ogre Zombie then back to the start so Death warps beside you and chain Death’s Body (only 8 Chain Evasion)!',
  },
  {
    id: 'vs-sb-05-asura',
    name: '[[SPOILER:Iron Maiden B3 Superboss|Asura]] (B3 & Powered-Up Keep Time Trial)',
    spoilerAlias: 'Iron Maiden B3 Superboss (999 HP)',
    location: 'Iron Maiden B3 — The Iron Maiden · Keep — Wiping Blood from Blades (Tigertail)',
    classAndDrops: 'Human · 999 HP / 999 MP · B3: Tigertail Sigil + #10 · Time Trial: Marlene’s Ring at ~3.1% (8/255)!',
    tactics: 'Smart trick: casting Leadbones or attack spells cancels Surging Balm and traps her in a loop of trying to recast it! In the Time Trial she wears Marlene’s Ring (+20 STR and +25 to all Classes and Elements, giving 407 physical Defense): cast Enlighten and Frost Fusion (22 MP), use a Mana Root, then cast Avalanche Lv. 2 (44 MP) twice if your Max MP is 88 or higher — or Avalanche Lv. 4 (60 MP) plus Mana items if below 88 MP (Water hits both her Sword Arm and Legs!). Low-INT backup: Aqua Blast, Lightning Bolt, or Lv. 3 Double Fang / Swallow Slash.',
  },
];

export const VERSIONS_AND_CONTAINER_NOTES = [
  { label: 'Japanese (SLPS-02377) vs. North American (SLUS-01040) Balance', detail: 'In the Japanese version, Raging Ache deals 20% of missing HP (lowered to 10% in North America/PAL) and Instill deals 10% of the enemy’s Max HP (lowered to 10% of Ashley’s base damage in North America/PAL), making Japanese boss fights much faster.' },
  { label: 'PAL 50Hz (SLES-02754/55/56) & PocketStation Myth', detail: 'PAL runs at 50 Hz with black borders and gives 2 extra frames on Chain Ability timing windows. Separate French and German discs exist. PocketStation is NOT supported in ANY region!' },
  { label: 'PS1 Classics (PS3/PSP/Vita) & Modern Status', detail: 'Released digitally on North American PSN (60 Hz, 2011), European PSN (50 Hz, 2009), and Japanese PSN (2009). No PS4, PS5, Switch, or PC remaster exists yet. PS1 Classics saves can be copied from PSP to PS Vita through Content Manager (via PC or PS3) and assigned to Virtual Memory Card Slot 1 or Slot 2 in the Vita’s PS1 settings menu (no Vagrant Story-specific Slot-2 quirk confirmed; NG+ reads clear data from whichever slot holds it).' },
  { label: 'Container Storage Limits & Forced-Save Warning', detail: 'Each save uses 3 Memory Card blocks. Bag vs. Container limits: Weapons 8/32, Blades 16/64, Grips 16/64, Shields 8/32, Armor 16/64, Gems 48/192, Misc. Items 64/256. The Container is stored on the Memory Card (slower loading, you cannot forge directly from it, and opening a Container forces a save that voids Title #17 No-Save!).' },
];
