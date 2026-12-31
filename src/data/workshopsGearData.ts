import type { UltimateGearEntry, WorkshopEntry } from '../types/guide';

export const WORKSHOPS_DATA: WorkshopEntry[] = [
  { id: 'ws-01-work-of-art', name: 'Work of Art', location: 'Catacombs — The Withered Spring', materials: 'Wood · Leather · Bronze', accessAndRole: '1st Workshop (Act I). Essential for forging high-INT Leather Hoplite Armor & Wood Hoplite Shield!' },
  { id: 'ws-02-magic-hammer', name: 'The Magic Hammer', location: 'Town Center West — The Rene Coastroad', materials: 'Bronze · Iron', accessAndRole: '2nd Workshop (Act II). Early Bronze + Iron → Hagane blade prep.' },
  { id: 'ws-03-keanes-crafts', name: 'Keane’s Crafts', location: 'The Keep — The Warrior’s Rest', materials: 'Bronze · Iron · Hagane', accessAndRole: '3rd Workshop (Act II). First Hagane-capable forge in Playthrough 1.' },
  { id: 'ws-04-junction-point', name: 'Junction Point', location: 'Town Center East — Rue Crimnade', materials: 'Wood · Leather · Bronze · Iron · Hagane', accessAndRole: 'Requires Cattleya Sigil (Dark Elemental, Undercity West — Fear of the Fall). All non-precious metals.' },
  { id: 'ws-05-metal-works', name: 'Metal Works', location: 'Town Center East — Rue Fisserano', materials: 'Silver · Damascus ONLY', accessAndRole: 'ONLY Playthrough 1 Silver/Damascus workshop (cannot mix precious + non-precious materials).' },
  { id: 'ws-06-godhands', name: 'Godhands (NG+ Master Forge)', location: 'Undercity West — Bite the Master’s Wounds', materials: 'ALL 7: Wood · Leather · Bronze · Iron · Hagane · Silver · Damascus', accessAndRole: 'NG+ ONLY: Gold Key at Tears from Empty Sockets or Corner of Prayers → Salvation for the Mother → Bite the Master’s Wounds (2× Death) → Rood Inverse north door. Required for EVERY lower-metal → Damascus cross-material recipe!' },
];

export const DAMASCUS_RECIPES_SUMMARY = [
  {
    category: '8 Cross-Type Blade Recipes → Damascus (Godhands + Silver Required!)',
    details: '1) Hagane Axe/Mace + Silver Polearm · 2) Silver Axe/Mace + Hagane Staff · 3) Silver Polearm + Hagane Dagger · 4) Hagane Dagger + Silver Staff · 5) Hagane Crossbow + Silver Great Sword · 6) Silver Great Axe + Hagane Crossbow · 7) Silver Great Sword + Iron Polearm · 8) Iron Staff + Silver Great Axe. (Same-type: Bronze+Iron=Hagane; Silver+Damascus=Silver; ONLY Damascus+Damascus stays Damascus!)',
  },
  {
    category: '4 Armor Recipes → Damascus (Strict Slot Order · Godhands)',
    details: 'Prereq Silver Armor: Leather Helm + Hagane Arm → Silver. Then: 1) Silver Helm (Slot 1) + Leather Leg (Slot 2) · 2) Leather Body (S1) + Silver Helm (S2) · 3) Silver Leg (S1) + Hagane Body (S2) · 4) Hagane Leg (S1) + Silver Leg (S2). Dominance: Leg > Arm > Body > Helm.',
  },
  {
    category: 'Shields — ZERO Lower-Metal Damascus Recipe Exists!',
    details: 'The ONLY shield combinations that produce Damascus are Damascus + Damascus or Wood + Damascus (in either slot). You must loot or farm a base Damascus shield first — such as the Damascus Circle Shield in The Gallows — before forging higher Damascus shields!',
  },
  {
    category: 'Gem Facts (No "Marlboro" or "Behemoth" Gems!)',
    details: 'Across all 46 gems in the game, "Marlboro" and "Behemoth" gems DO NOT EXIST! The real top gems are Arturos (+8 STR, +15 INT, +8 AGI, and +30 to all 6 Classes and 7 Elements), Beowulf (+30 Phantom), Berial Blackpearl (+30 Dark), and Morlock Jet (+15 Dark).',
  },
];

export const ULTIMATE_GEAR_DATA: UltimateGearEntry[] = [
  { id: 'ug-01-holy-win', name: 'Excalibur — Damascus Holy Win (Great Sword)', category: 'Ultimate Blade', dropOrRecipe: 'Last Crusader in Iron Maiden B2 — Tormentum Insomniae (enter at 149 HP or less): ~1.2% (3/255)', statsAndMeta: '35 base STR (strongest Great Sword in the game), paired with Spiral Hilt (3 gem slots), Arturos Gem, and Berial Blackpearl.' },
  { id: 'ug-02-rhomphaia', name: 'Damascus Rhomphaia ("Pinaka" / "Ascalon" — 1H Sword)', category: 'Ultimate 1H Blade', dropOrRecipe: '8 Iron Maiden B2 Dark Crusader rooms (149 HP or less): Pinaka [D] in The Mind Burns at ~3.9% (10/255) · Ascalon [D] in The Spider at ~3.1% (8/255) · Spiral Hilt [3] drops: Isolde [H] in Tablillas & Dainslaif [S] in Brank at ~2.0% (5/255) each · Brionac [H] in The Eunics’ Lot at ~5.1% (13/255) · Mjolnir [S] in The Oven at Neisse at ~5.1% (13/255) · Sarnga [H] in The Rack at ~3.9% (10/255) · Izanagi [S] in The Cold’s Bridle at ~3.1% (8/255)', statsAndMeta: 'Strongest one-handed Sword in the game and a special material converter (rank #7): placing a Damascus Rhomphaia in Slot 1 with a Dagger or Staff in Slot 2 keeps Slot 2’s blade and converts its material to Damascus. Make sure your HP is 149 or less before entering the room.' },
  { id: 'ug-03-brandestoc', name: 'Damascus Brandestoc (Top Polearm) & Hand of Light', category: 'Ultimate Polearm / Converter', dropOrRecipe: 'Brandestoc [D] via Godhands (keep the White Cargo Damascus Voulge from Mines B1 Mining Regrets to save forging steps). Hand of Light drops in Iron or Hagane only: Minotaur Time Trial [I] at ~5.1% (13/255), Minotaur Zombie [H] on repeat visits at ~5.1% (13/255), and Minotaur Lord [H] on repeat visits at ~3.1% (8/255)', statsAndMeta: 'Hand of Light is a special Heavy Mace material converter (Dominance Rank #1): placing it in Slot 1 with any non-Heavy Mace in Slot 2 keeps Slot 2’s blade and converts its material to Iron or Hagane. A Damascus or Silver Hand of Light is impossible.' },
  { id: 'ug-04-dread-hoplite', name: 'Dread Armor (D) vs. Hoplite Armor (L) + Hoplite Shield (W)', category: 'Endgame Armor & Shield', dropOrRecipe: 'Dread [D]: forge at Godhands from Tilt, Plate, Fluted, and Missaglia armor · Hagane [H] Hoplite chests: B2 Lead Sprinkler (Helm) & Squassation (Shield) + B3 Saint Elmo’s Belt (Leggings/Glove) & Dunking the Witch (Armor/Glove)', statsAndMeta: 'Damascus Dread gives the highest physical Defense, while full Leather Hoplite Armor plus a Wood Hoplite Shield beats Damascus Dread by +25 INT for Magic Defense. Because the B2/B3 chests drop Hagane pieces, Leather Hoplite Armor must be forged using Leather slot rules, and Wood Hoplite Shield must be built purely from Wood + Wood shields (Wood + Hagane produces Hagane).' },
  { id: 'ug-05-marlene-arturos', name: 'Arturos Gem & Marlene’s Ring (Best Accessory)', category: 'Ultimate Gem & Ring', dropOrRecipe: 'Arturos: socketed inside Last Crusader’s Excalibur at ~1.2% (3/255) · Marlene’s Ring: Keep Time Trial [[SPOILER:B3 Superboss|Asura]] at ~3.1% (8/255)', statsAndMeta: 'Arturos adds +30 to all 6 Classes and all 7 Elements. Time Trial Death and Ogre Zombie also drop Morgan’s Nails and Nimje Coif at ~3.1% (8/255) each.' },
];
