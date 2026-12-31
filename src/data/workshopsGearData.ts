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
    details: 'Verified from SHIELD.SYD: The ONLY shield combinations yielding Damascus are Damascus + Damascus or Wood + Damascus / Damascus + Wood. Farm a base Damascus shield drop (e.g., Dread/Hoplite) first!',
  },
  {
    category: 'Gems Fact-Check (No "Marlboro" or "Behemoth" Gems!)',
    details: 'Disc table (0x01–0x2F, 46 gems): "Marlboro" and "Behemoth" gems DO NOT EXIST! Real top gems: Arturos (+8 STR/+15 INT/+8 AGI/+30 ALL 6 Classes & 7 Affinities), Beowulf (Phantom +30), Berial Blackpearl (Dark +30), Morlock Jet (Dark +15).',
  },
];

export const ULTIMATE_GEAR_DATA: UltimateGearEntry[] = [
  { id: 'ug-01-holy-win', name: 'Excalibur — Damascus Holy Win (Great Sword)', category: 'Ultimate Blade', dropOrRecipe: 'Last Crusader (Iron Maiden B2 — Tormentum Insomniae, <=149 HP): 3/255 (~1.18%)', statsAndMeta: '35 base STR (highest Great Sword!) + Spiral Hilt (3 gem slots) + Arturos Gem + Berial Blackpearl!' },
  { id: 'ug-02-rhomphaia', name: 'Damascus Rhomphaia ("Pinaka" / "Ascalon" — 1H Sword)', category: 'Ultimate 1H Blade', dropOrRecipe: '8 Iron Maiden B2 Dark Crusader rooms (<=149 HP): Pinaka [D] The Mind Burns (10/255) · Ascalon [D] The Spider (8/255) · Spiral Hilt [3]: Isolde [H] Tablillas & Dainslaif [S] Brank (5/255 ea.) · plus Brionac [H] Eunics’ Lot (13/255), Mjolnir [S] Oven at Neisse (13/255), Sarnga [H] The Rack (10/255), Izanagi [S] Cold’s Bridle (8/255)', statsAndMeta: 'Best 1H Sword in game; converter rank #7 (converts Daggers & Staves). Keep HP <=149 when entering the room!' },
  { id: 'ug-03-brandestoc', name: 'Damascus Brandestoc (Top Polearm) & Hand of Light', category: 'Ultimate Polearm / Converter', dropOrRecipe: 'Brandestoc [D] via Godhands (KEEP White Cargo Voulge [D] from Mines B1 Mining Regrets to slash forge steps!). Hand of Light = Iron/Hagane ONLY (Minotaur Time Trial [I] 13/255, Minotaur Zombie 13/255, Minotaur Lord [H] 8/255)', statsAndMeta: 'Hand of Light is Heavy Mace (Dominance Rank #1 — converts non-Heavy Maces to Iron/Hagane; Damascus/Silver Hand of Light is IMPOSSIBLE!).' },
  { id: 'ug-04-dread-hoplite', name: 'Dread Armor (D) vs. Hoplite Armor (L) + Hoplite Shield (W)', category: 'Endgame Armor & Shield', dropOrRecipe: 'Dread [D]: Godhands from Tilt/Plate/Fluted/Missaglia · Hagane [H] Hoplite chests: B2 Lead Sprinkler (Helm) & Squassation (Shield) + B3 Saint Elmo’s Belt (Leggings/Glove) & Dunking the Witch (Armor/Glove)', statsAndMeta: 'Dread [D] = peak physical DEF; full Leather Hoplite Armor + Wood Hoplite Shield beats Dread [D] by +25 INT for Magic Defense! Note: B2/B3 chests drop HAGANE [H] — Leather Hoplite Armor must be forged via Leather slot rules, and Wood Hoplite Shield must be forged purely up from Wood+Wood shields (Wood + Hagane = Hagane!).' },
  { id: 'ug-05-marlene-arturos', name: 'Arturos Gem & Marlene’s Ring (Best Accessory)', category: 'Ultimate Gem & Ring', dropOrRecipe: 'Arturos: socketed in Last Crusader Excalibur (3/255) · Marlene’s Ring: Keep Time Trial [[SPOILER:B3 Superboss|Asura]] (8/255)', statsAndMeta: 'Arturos adds +30 to all 6 Classes & 7 Affinities; Time Trial Death/Ogre Zombie also drop Morgan’s Nails & Nimje Coif (8/255).' },
];
