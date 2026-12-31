import type { TrickyRoomEntry, WalkthroughStop } from '../types/guide';

export const WALKTHROUGH_STOPS: WalkthroughStop[] = [
  {
    id: 'wt-01-prologue-wine-cellar',
    order: 1,
    phaseId: 'act1-infiltration',
    phaseLabel: 'Act I · Prologue & Wine Cellar',
    zoneBadge: 'Duke Bardorba’s Manor → Wine Cellar (18 Rooms)',
    title: 'Prologue & Wine Cellar — Minotaur, Degenerate & Dullahan',
    warningNote:
      '2 SEPARATE CHESTS IN THE GALLOWS: Wine Cellar — The Gallows holds an initial chest AND later spawns a second Chest-Key chest after obtaining the Stock Sigil (Minotaur Zombie revisit). Both count toward the 52-chest Treasure Hunter title!',
    summary:
      'Clear the non-revisitable Manor tutorial (does NOT count toward the 361 Leá Monde rooms), then descend into Wine Cellar for Minotaur (Chamomile Sigil + Grimoire Debile/Degenerate) and Dullahan.',
    steps: [
      'Complete Duke Bardorba’s Manor (Crimson Blades & Wyvern tutorial) to enter Leá Monde.',
      'Defeat Minotaur in The Gallows for Chamomile Sigil and guaranteed Grimoire Debile (Degenerate — lowers enemy STR!).',
      'Clear the 3-second timed lever door in The Rich Drown in Wine and defeat Dullahan in The Hero’s Winehall.',
      'Start learning Chain Abilities (Heavy Shot, Raging Ache, Temper) and Defense Abilities (Ward, Impact Guard, Reflect Damage) early.',
    ],
    pickups: [
      { id: 'pk-01-chamomile', name: 'Chamomile Sigil & Grimoire Debile (Degenerate)', location: 'Wine Cellar — The Gallows (1st visit)', category: 'grimoire' },
      { id: 'pk-01-gallows-chest', name: 'The Gallows Chest #1 (Revisit later w/ Stock Sigil for Chest #2!)', location: 'Wine Cellar — The Gallows', category: 'gear' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-02-catacombs-sanctum',
    order: 2,
    phaseId: 'act1-infiltration',
    phaseLabel: 'Act I · Catacombs & Sanctum',
    zoneBadge: 'Catacombs (18) → Sanctum (13)',
    title: 'Catacombs (Work of Art) & Sanctum (Prostasia & Analyze)',
    summary:
      'Survive the 60-second Ghost earthquake room, unlock your first Workshop (Work of Art: Wood/Leather/Bronze), and defeat Golem (Prostasia) and Dragon (Analyze) in Sanctum.',
    steps: [
      'Don’t miss the elevated crate-puzzle doorway in Catacombs (Rodent-Ridden Chamber / The Bandits’ Hideout) — notorious 100% Map miss!',
      'Defeat 2× Lizardmen (The Beast’s Domain → Lily Sigil) and open Workshop #1: Work of Art (The Withered Spring — Wood, Leather, Bronze).',
      'In Sanctum, enter Alchemists’ Laboratory (easy-to-miss side room), defeat Golem in Hall of Sacrilege (guaranteed Grimoire Ameliorer / Prostasia!), and defeat Dragon in The Cleansing Chantry (guaranteed Grimoire Analyse!).',
    ],
    pickups: [
      { id: 'pk-02-work-of-art', name: 'Workshop #1: Work of Art (Wood, Leather, Bronze)', location: 'Catacombs — The Withered Spring', category: 'workshop' },
      { id: 'pk-02-prostasia-analyze', name: 'Grimoire Ameliorer (Prostasia) & Grimoire Analyse (Analyze)', location: 'Sanctum — Hall of Sacrilege & Cleansing Chantry', category: 'grimoire' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-03-town-west-mines-b1',
    order: 3,
    phaseId: 'act2-city',
    phaseLabel: 'Act II · Town Center West & Mines B1',
    zoneBadge: 'Town West (10) · Walls West (3) · Mines B1 (24)',
    title: 'Town Center West (Magic Hammer) & Abandoned Mines B1',
    summary:
      'Defeat Duane & Crimson Knights for the Crimson Key, unlock The Magic Hammer (Bronze/Iron), and clear Abandoned Mines B1 (Wyvern, Fire Elemental, Ogre, Eureka Grimoire).',
    steps: [
      'Open Workshop #2: The Magic Hammer (Town Center West — The Rene Coastroad: Bronze & Iron).',
      'Defeat Duane & 2 Crimson Knights in Tircolas Flow for the Crimson Key (unlocks Rue Vermillion).',
      'In Abandoned Mines B1: defeat Wyvern (Hyacinth Sigil), grab Fern Sigil in Coal Mine Storage, defeat Fire Elemental & Ogre, and open the locked chest in Miners’ Resting Hall (once you have Unlock) for Grimoire Visible (Eureka).',
    ],
    pickups: [
      { id: 'pk-03-magic-hammer', name: 'Workshop #2: The Magic Hammer (Bronze, Iron)', location: 'Town Center West — The Rene Coastroad', category: 'workshop' },
      { id: 'pk-03-crimson-key', name: 'Crimson Key & Hyacinth/Fern Sigils', location: 'Tircolas Flow & Abandoned Mines B1', category: 'key' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-04-undercity-west-snowfly',
    order: 4,
    phaseId: 'act2-city',
    phaseLabel: 'Act II · Undercity West & Snowfly Forest',
    zoneBadge: 'Undercity West (28) · Snowfly Forest (26) · Walls South (5)',
    title: 'Undercity West, Snowfly Forest Maze & Bronze Key',
    summary:
      'Defeat Giant Crab, map all 26 non-Euclidean Snowfly Forest clearings (Earth Dragon → Bronze Key), and fight alongside Sydney against Father Grissom & Dark Crusader.',
    steps: [
      'Check every warping exit in Snowfly Forest (26 countable rooms — dead-end clearings like Forest River & Hewn from Nature are common 99% Map traps!).',
      'Defeat Earth Dragon for the Bronze Key, then survive Father Grissom & Dark Crusader.',
      'Clear the timed battle in City Walls South (Swords for the Land) to unlatch the shortcut back to Town Center West.',
    ],
    pickups: [
      { id: 'pk-04-bronze-key', name: 'Bronze Key (Earth Dragon)', location: 'Snowfly Forest', category: 'key' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-05-keep-town-south-east',
    order: 5,
    phaseId: 'act2-city',
    phaseLabel: 'Act II · The Keep & Town Center East',
    zoneBadge: 'The Keep (7) · Town South (8) · Town East (10)',
    title: 'The Keep (Keane’s Crafts) & Town Center East Workshops',
    summary:
      'Unlock Keane’s Crafts (first Hagane workshop!), sweep City Walls North before Blood Lizards despawn, and prepare to unlock Junction Point & Metal Works in Town Center East.',
    steps: [
      'Open Workshop #3: Keane’s Crafts (The Keep — The Warrior’s Rest: Bronze, Iron, Hagane). Note the 8 sealed Time Trial doors in The Keep corridors (unlocked by Iron Maiden sigils!).',
      'Single-Cycle Spawn Alert: In City Walls North (From Boy to Hero), Blood Lizards are replaced by the Phantom Dummy after taking the Aster Sigil — farm them beforehand if wanted.',
      'In Town Center East, locate Workshop #4: Junction Point (Rue Crimnade, requires Cattleya Sigil from Dark Elemental in Undercity West — Wood/Leather/Bronze/Iron/Hagane) and Workshop #5: Metal Works (Rue Fisserano — ONLY Cycle 1 Silver & Damascus workshop!).',
    ],
    pickups: [
      { id: 'pk-05-keane-junction-metal', name: 'Workshops #3–#5: Keane’s Crafts, Junction Point & Metal Works', location: 'The Keep & Town Center East', category: 'workshop' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-06-undercity-east-teleport',
    order: 6,
    phaseId: 'act2-city',
    phaseLabel: 'Act II · Undercity East',
    zoneBadge: 'Undercity East (13 Rooms)',
    title: 'Undercity East — Teleportation (Lich), Herakles & Rare Banish',
    warningNote:
      'RAREST NON-BOSS GRIMOIRE: Grimoire Banish drops ONLY from the Harpy in Undercity East (Arms Against Invaders) at 13/255 (~5.10%)! Also defeat the Lich in Bazaar of the Bizarre to automatically learn Teleportation (no Grimoire exists!).',
    summary:
      'Claim Herakles (Harpy in Place of Free Words), farm Grimoire Banish (13/255), obtain the Stock Sigil (for Wine Cellar revisit!), and learn Teleportation from the Lich.',
    steps: [
      'Defeat Harpy in Place of Free Words (1st visit) for guaranteed Grimoire Intensite (Herakles — massive STR buff!).',
      'Defeat the Lich in Bazaar of the Bizarre to automatically learn Teleportation (costs 15 + 4 × Circles MP; unlocks fast travel across all 35 NG+ Save Circles!).',
      'Farm the Harpy in Arms Against Invaders for Grimoire Banish (13/255, sole source) and grab the Stock Sigil to revisit Wine Cellar — The Gallows (Minotaur Zombie + Chest #2!).',
    ],
    pickups: [
      { id: 'pk-06-teleport', name: 'Teleportation Spell (Automatic — No Grimoire!)', location: 'Undercity East — Bazaar of the Bizarre (Lich)', category: 'grimoire' },
      { id: 'pk-06-herakles-banish', name: 'Grimoire Intensite (Herakles) & Grimoire Banish (13/255)', location: 'Undercity East — Free Words & Arms Against Invaders', category: 'grimoire' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-07-mines-b2-quarry',
    order: 7,
    phaseId: 'act3-cathedral',
    phaseLabel: 'Act III · Abandoned Mines B2 & Limestone Quarry',
    zoneBadge: 'Mines B2 (29) · Limestone Quarry (31)',
    title: 'Abandoned Mines B2 & Limestone Quarry (Silver Key & Excavated Hollow)',
    summary:
      'Push through Abandoned Mines B2 and Limestone Quarry (31 rooms), checking the notoriously hidden Excavated Hollow room and the 4-room Silver Key wing.',
    steps: [
      'Map Trap #1: In Limestone Quarry, check Excavated Hollow — it sits tucked underneath another room on the 3D rotating map and is missed constantly.',
      'Map Trap #2: Open the Silver Key door at The Auction Block to sweep the 4-room side wing connecting toward Temple of Kiltia.',
      'Note: Limestone Quarry — Companions in Arms (Gold Key, NG+) holds Grimoire Fleau (Curse) in a chest.',
    ],
    pickups: [
      { id: 'pk-07-quarry-rooms', name: 'Excavated Hollow & Auction Block Silver-Key Wing Mapped', location: 'Limestone Quarry', category: 'key' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-08-kiltia-iron-maiden-b1',
    order: 8,
    phaseId: 'act3-cathedral',
    phaseLabel: 'Act III · Temple of Kiltia & Iron Maiden B1',
    zoneBadge: 'Temple of Kiltia (8) · Iron Maiden B1 (23)',
    title: 'Temple of Kiltia & Iron Maiden B1 (Chest Key, Exorcism & 2 Sigils)',
    summary:
      'Clear Temple of Kiltia (Minotaur Lord drops Hagane Hand of Light at 8/255 on repeat visits!), then enter Iron Maiden B1 with the Iron Key to grab the Chest Key (#14 Hoard-Finder!), Exorcism, and Kalmia/Columbine Sigils.',
    steps: [
      'Complete Temple of Kiltia (8 rooms) — repeat visits to The Chapel of Meschaunce let you farm (H) Hand of Light (8/255, Rank #1 Heavy Mace converter!).',
      'Use Iron Key to enter Iron Maiden B1: defeat Wraith in The Cauldron (1st visit) for guaranteed Grimoire Exsorcer (Exorcism!).',
      'Grab the Chest Key in Iron Maiden B1 (Spanish Tickler) — unlocks Title #14 Hoard-Finder and lets you open all locked chests across Leá Monde (52 total in NG+!).',
      'Collect Kalmia & Columbine Sigils in B1 (unlock the first 2 of 8 Keep Time Trials).',
    ],
    pickups: [
      { id: 'pk-08-chest-key', name: 'Chest Key (Title #14 Hoard-Finder)', location: 'Iron Maiden B1 — Spanish Tickler', category: 'key' },
      { id: 'pk-08-exorcism', name: 'Grimoire Exsorcer (Exorcism) & Kalmia/Columbine Sigils', location: 'Iron Maiden B1 — The Cauldron', category: 'grimoire' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-09-great-cathedral-puzzles',
    order: 9,
    phaseId: 'act3-cathedral',
    phaseLabel: 'Act III · Great Cathedral (B1–L4)',
    zoneBadge: 'Cathedral B1 (6) · L1 (9) · L2 (11) · L3 (5) · L4 (1)',
    title: 'Great Cathedral B1–L4 — Hidden Cloudstone Rooms & Atrium Prep',
    warningNote:
      'CRITICAL END-OF-RUN WIPE: ALL Misc. Items (Elixirs, Wines, Grimoires) in BOTH Inventory AND Container are DELETED when starting NG+! Consume every single Elixir, Stat Wine (Valens/Prudens/Virtus/Volare/Audentia), and unread Grimoire at L4 The Atrium BEFORE entering the Roof!',
    summary:
      'Navigate the vertical Great Cathedral switch puzzles, visit all 4 easily missed side rooms (Convent Room, Where Darkness Spreads, Flayed Confessional, Monk’s Leap), and prep at L4 The Atrium.',
    steps: [
      'Hit all 4 notorious Great Cathedral side rooms: The Convent Room (L2 lift via Into Holy Battle), Where Darkness Spreads (ride Cloudstone down from L2 An Arrow into Darkness), The Flayed Confessional (L1), and Monk’s Leap (L1 via The Acolyte’s Weakness).',
      'At Great Cathedral L4 (The Atrium), verify your map percentage: in NG+ 100% Map runs, maximum displayable Map % BEFORE entering the Roof is 99% (359/361)! Entering Dome + Paling hits 361/361 (100%).',
      'Drink EVERY Elixir, Wine, and read EVERY Grimoire in both Bag and Container before climbing to the Roof!',
    ],
    pickups: [
      { id: 'pk-09-cathedral-side', name: 'All 4 Hidden Cathedral Side Rooms Mapped (B1–L4)', location: 'Great Cathedral L1–L2', category: 'gear' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-10-great-cathedral',
    order: 10,
    phaseId: 'act3-cathedral',
    phaseLabel: 'Act III · Great Cathedral Roof Finale',
    zoneBadge: 'Great Cathedral Roof — Dome & Paling (2 Rooms)',
    title: 'Great Cathedral Roof — Final Boss & Unlocking New Game+',
    spoilerTitle: 'Great Cathedral Roof — [[SPOILER:Final Boss|Romeo Guildenstern & Dark Angel]] (Unlocks Rood Inverse!)',
    summary:
      'Defeat both forms on Dome & Paling to earn Title #01 (Seeker of Truth), unlock Clear Game Data (New Game+), and automatically activate the Rood Inverse (Blood-Sin) to open all NG+ endgame areas!',
    steps: [
      'Form 1 (Dome — Evil, 540 HP / 90 MP): Keep Magic Ward active so Dispel cannot wipe Herakles/Prostasia; chain body with your strongest Evil/Edged weapon.',
      'Form 2 (Paling — Evil, 666 HP / 666 MP): Equip Shadow Guard / Demonscale; stand centered and track camera until he flashes red. You can INTERRUPT Bloody Sin by firing a ranged Break Art (L2 shortcut) as he ascends above Ashley!',
      'Save Clear Game Data to begin New Game+: Stats, Equipment, Container Gear/Gems, Learned Magic, Break Arts, Battle Abilities, Titles & Score carry over; Keys, Sigils, Map/Chests & ALL Misc. Items reset!',
    ],
    pickups: [
      { id: 'pk-10-rood-inverse', name: 'Clear Game Data → Automatic Rood Inverse (Blood-Sin) Active!', location: 'Great Cathedral Roof Clear', category: 'key' },
    ],
    boss: {
      name: '[[SPOILER:Final Boss|Romeo Guildenstern → Dark Angel]]',
      zoneAndClass: 'Dome (540 HP) & Paling (666 HP / 666 MP) · Class: Evil',
      threats: 'Dispel, Tarnish, Curse, Apocalypse, Judgment, and Bloody Sin (heavy Dark physical AoE).',
      strategy: [
        'Form 1: Maintain Magic Ward + Herakles + Prostasia.',
        'Form 2: Cancel Bloody Sin with a ranged Break Art during his ascent; guard Dark nukes with Demonscale / Shadow Guard.',
      ],
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-11-ngplus-godhands',
    order: 11,
    phaseId: 'ngplus-rood',
    phaseLabel: 'NG+ Rood Inverse · Doors #1 & #2',
    zoneBadge: 'Town West → Undercity West → Escapeway (8) → Godhands',
    title: 'NG+ Rood Inverse — Escapeway, Gold Key & Godhands Workshop',
    summary:
      'Use the automatic Rood Inverse on Glacialdra Kirk Ruins (Town Center West) and Crossroads of Rest (Undercity West) to map Escapeway (8 rooms), grab the Gold Key (#13), and unlock Workshop #6: Godhands (ALL 7 materials!).',
    steps: [
      'Rood Inverse Door #1 (Town Center West — Glacialdra Kirk Ruins): Opens Undercity West NW wing (Path to the Greengrocer, Crossroads of Rest, Path of the Children) → use Iron Key for Escapeway (8 rooms, Buried Alive requires Gold Key).',
      'Rood Inverse Door #2 (Undercity West — Crossroads of Rest): Opens Corner of the Wretched & Beggars of the Mouthharp.',
      'Reach the far side of The Crumbling Market (via Silver Key) to claim the Gold Key (Title #13 Bearer of the New World!).',
      'Use Gold Key in Undercity West (The Body Fragile Wields → Salvation for the Mother → Bite the Master’s Wounds) to open Workshop #6: Godhands — the ONLY workshop supporting all 7 materials for lower-metal → Damascus upgrades!',
    ],
    pickups: [
      { id: 'pk-11-gold-key', name: 'Gold Key (Title #13 Bearer of the New World)', location: 'Undercity West — The Crumbling Market (NG+)', category: 'key' },
      { id: 'pk-11-godhands', name: 'Workshop #6: Godhands (ALL 7 Materials!)', location: 'Undercity West — Bite the Master’s Wounds (NG+)', category: 'workshop' },
    ],
    storyModeEssential: false,
  },
  {
    id: 'wt-12-ngplus-snowfly-golem',
    order: 12,
    phaseId: 'ngplus-rood',
    phaseLabel: 'NG+ Rood Inverse · Door #3 & Gold Key Zones',
    zoneBadge: 'Snowfly East (3) · Forgotten Pathway (5) · Mines B2 Connector',
    title: 'NG+ — Damascus Crab (Platinum Key), Damascus Golem (Steel Key) & Connectors',
    summary:
      'Open Rood Inverse Door #3 (City Walls East) for Damascus Crab (Platinum Key!), clear Forgotten Pathway for Damascus Golem & Steel Key, and walk the empty Mines B2 Gold-Key connector for 100% Map.',
    steps: [
      'Rood Inverse Door #3 (City Walls East — Train and Grow Strong): Enters Snowfly Forest East (3 rooms) → defeat Damascus Crab (Beast, 500 HP — weak to Blunt + Fire) for Platinum Key & Title #06!',
      'Use Gold Key in The Keep (The Soldier’s Bedding) to enter Forgotten Pathway (5 rooms) → grab Steel Key (The Fallen Knight) and defeat Damascus Golem (Evil, 560 HP — Blunt + Air) for Title #05!',
      '100% Map & Chest Cleanup: Open Gold Key doors in Escapeway (Buried Alive), Limestone Quarry (Companions in Arms — Curse Grimoire!), and the treasureless Abandoned Mines B2 Gold-Key connector (The Sinner’s Corner → Bandits’ Hollow).',
    ],
    pickups: [
      { id: 'pk-12-platinum-steel', name: 'Platinum Key (Snowfly East) & Steel Key (Forgotten Pathway)', location: 'Damascus Crab & The Fallen Knight (NG+)', category: 'key' },
    ],
    storyModeEssential: false,
  },
  {
    id: 'wt-13-iron-maiden-b1-b2-map',
    order: 13,
    phaseId: 'iron-maiden',
    phaseLabel: 'NG+ Iron Maiden · B1 Deep & B2 Maze',
    zoneBadge: 'Iron Maiden B1 Deep → Iron Maiden B2 (22 Warping Rooms)',
    title: 'Iron Maiden B1 Deep (Wyvern Queen) & B2 Full 22-Room Map Route',
    warningNote:
      '100% MAP TRAP IN IRON MAIDEN B2: A Paling disables the map until B3, and taking the "quick route" from The Strappado skips 7–9 rooms! Follow the verified 100% loop from The Strappado: W → W → S → E → N → N → W → S → W!',
    summary:
      'Use Steel & Platinum Keys in Iron Maiden B1 to beat Wyvern Queen (Anemone Sigil — 15 INT, one-shot with Explosion Lv.4!), then sweep all 22 rooms and 4 bosses of Iron Maiden B2.',
    steps: [
      'Iron Maiden B1 Deep: Open Impalement (Steel Key at Hanging) and Knotting (Wyvern Queen, Dragon 700 HP, 15 INT → Explosion Lv. 4 one-shot → Anemone Sigil!).',
      'Iron Maiden B2 Bosses & Sigils: Dark Dragon (Ordeal by Fire → Verbena Sigil), Ravana (Pressing → Schirra Sigil + Title #07), Dragon Zombie (The Saw → Marigold Sigil + Title #08), Death & Ogre Zombie (The Shin-Vice → Azalea Sigil + Title #09).',
      'From The Strappado, follow W → W → S → E → N → N → W → S → W (Thumbscrews → Pendulum → Dragging → Strangulation → Tablillas → Ordeal by Water → Tongue Slicer → Brank → Tormentum Insomniae) to register all 22 B2 rooms!',
    ],
    pickups: [
      { id: 'pk-13-b2-sigils', name: 'Anemone, Verbena, Schirra, Marigold & Azalea Sigils', location: 'Iron Maiden B1 Deep & B2', category: 'sigil' },
    ],
    storyModeEssential: false,
  },
  {
    id: 'wt-14-holy-win-farm',
    order: 14,
    phaseId: 'iron-maiden',
    phaseLabel: 'NG+ Iron Maiden B2 · <=149 HP Spawns',
    zoneBadge: 'Tormentum Insomniae · The Mind Burns · The Spider',
    title: 'Low-HP Farming (<=149 HP) — Holy Win (3/255), Arturos Gem & Rhomphaia',
    summary:
      'Enter specific Iron Maiden B2 rooms at 149 HP or lower to spawn Last Crusader (Excalibur = Damascus Holy Win + Arturos Gem at 3/255!) and Damascus Rhomphaia Dark Crusaders.',
    steps: [
      'Drop Ashley’s HP to <=149 (via Break Arts / Crimson Pain) before entering Tormentum Insomniae (cycle the door to B3 The Iron Maiden for fast resets!).',
      'Last Crusader drops Excalibur — Damascus Holy Win (35 base STR, strongest Great Sword!) + Spiral Hilt (3 slots) + Arturos Gem (+8 STR/+15 INT/+8 AGI/+30 ALL 6 Classes & 7 Affinities!) + Berial Blackpearl at 3/255 (~1.18%).',
      'For Damascus Rhomphaia (1H Sword) at <=149 HP: farm Dark Crusader in The Mind Burns ("Pinaka", 10/255) or The Spider ("Ascalon", 8/255).',
    ],
    pickups: [
      { id: 'pk-14-holy-win', name: 'Excalibur (Damascus Holy Win + Arturos Gem, 3/255)', location: 'Iron Maiden B2 — Tormentum Insomniae (<=149 HP)', category: 'gear' },
      { id: 'pk-14-rhomphaia', name: 'Damascus Rhomphaia ("Pinaka" 10/255 · "Ascalon" 8/255)', location: 'Iron Maiden B2 — The Mind Burns / The Spider', category: 'gear' },
    ],
    storyModeEssential: false,
  },
  {
    id: 'wt-15-iron-maiden-b3',
    order: 15,
    phaseId: 'iron-maiden',
    phaseLabel: 'NG+ Iron Maiden B3 · Final Superboss',
    zoneBadge: 'Iron Maiden B3 (4 Rooms — The Iron Maiden)',
    title: 'Iron Maiden B3 (4 Rooms) & Ultimate Superboss',
    spoilerTitle: 'Iron Maiden B3 — [[SPOILER:Iron Maiden B3 Superboss|Asura]] (999 HP, Tigertail Sigil)',
    summary:
      'Sweep all 4 rooms of Iron Maiden B3 (including Saint Elmo’s Belt & Dunking the Witch Hoplite chests) and defeat the 999-HP B3 Superboss for the Tigertail Sigil and Title #10!',
    steps: [
      'Open the Hoplite Armor/Shield chests in B3 (remember: Leather Hoplite Armor + Wood Hoplite Shield beats Damascus Dread Armor by +25 INT for Magic Defense!).',
      'Defeat [[SPOILER:the B3 Superboss|Asura]] (Human, 999 HP / 999 MP) in The Iron Maiden: use Enlighten + Leadbones + Avalanche Lv. 2/4 (Water hits both Sword Arm & Legs for weakness!) or Light to Head.',
      'Claim Tigertail Sigil (unlocks the final 8th Keep Time Trial!) and Title #10 (Warrior of [[SPOILER:B3 Superboss|Asura]]).',
    ],
    pickups: [
      { id: 'pk-15-tigertail', name: 'Tigertail Sigil & Title #10', location: 'Iron Maiden B3 — The Iron Maiden', category: 'sigil' },
    ],
    boss: {
      name: '[[SPOILER:Iron Maiden B3 Superboss|Asura]] (999 HP / 999 MP)',
      zoneAndClass: 'Iron Maiden B3 — The Iron Maiden · Class: Human',
      threats: 'Limb-specific resistances and high-INT elemental/status barrages.',
      strategy: [
        'Weaknesses: Head (Light), Legs (Water/Dark), Sword Arm (Water + Blunt/Piercing), Axe Arm (Earth), Mace Arm (Air), Spear Arm (Fire).',
        'Cast Enlighten + Leadbones + Frost Fusion, then spam Avalanche Lv. 2/4 to nuke Sword Arm & Legs simultaneously.',
      ],
    },
    storyModeEssential: false,
  },
  {
    id: 'wt-16-time-trials-gmb',
    order: 16,
    phaseId: 'ngplus-rood',
    phaseLabel: 'NG+ Summit · Keep Time Trials & GMB',
    zoneBadge: 'The Keep (8 Time Attack Doors) → 361/361 & 52/52 Finale',
    title: 'All 8 Keep Time Trials, Marlene’s Ring (8/255) & 100% Cycle Finish',
    warningNote:
      'NA CODE QUIRK vs. RA #11275: In NA PS1 code, Title #11 (Conqueror of Time) pops on ANY clear of all 8 trials, whereas RetroAchievements #11275 enforces "Excellent!!" (< 30.00s) on all 8! Also remember: finish the final boss at 359/361 (99%) & 52/52 chests to pop Titles #03 & #04!',
    summary:
      'Clear all 8 Keep Time Attack doors (<30.00s for Excellent!!), farm Marlene’s Ring (8/255 from Time Trial B3 boss!), complete 359/361 rooms + 52/52 chests, and beat the Cathedral Roof to lock in 100%!',
    steps: [
      'A Storm of Arrows: Kalmia (Minotaur — Iron Hand of Light 13/255) & Columbine (Dragon).',
      'Urge the Boy On: Anemone (Earth Dragon) & Verbena (Snow Dragon).',
      'A Taste of the Spoils: Schirra (Damascus Golem) & Marigold (Damascus Crab).',
      'Wiping Blood from Blades: Azalea (buffed Death & Ogre Zombie — Morgan’s Nails 8/255, Nimje Coif 8/255, Damascus Bastard Sword + Spiral Hilt 13/255!) & Tigertail (buffed [[SPOILER:B3 Superboss|Asura]] — hardest fight in the game, drops Marlene’s Ring at 8/255!).',
      'Confirm 52/52 chests & 99% Map (359/361) at Great Cathedral L4 The Atrium, drink all Misc. items, then enter Dome + Paling to hit 361/361 (100%)!',
    ],
    pickups: [
      { id: 'pk-16-marlene-ring', name: 'Marlene’s Ring (8/255) & All 8 Keep Time Trials Cleared', location: 'The Keep — Wiping Blood from Blades', category: 'boss' },
    ],
    storyModeEssential: false,
  },
];

export const TRICKY_MAP_ROOMS: TrickyRoomEntry[] = [
  { id: 'rm-01-maiden-b2', zone: 'Iron Maiden B2 (22 rooms)', roomOrCondition: 'Full Loop from The Strappado: W → W → S → E → N → N → W → S → W', whyMissed: 'Map disabled until B3; quick route skips 7–9 warping rooms (Thumbscrews through Brank)!' },
  { id: 'rm-02-gallows', zone: 'Wine Cellar (18 rooms)', roomOrCondition: 'The Gallows & Room of Rotten Grapes (Stock Sigil revisit)', whyMissed: 'Holds BOTH Chest #1 (initial) and Chest #2 (Minotaur Zombie revisit) out of 52 total chests!' },
  { id: 'rm-03-quarry', zone: 'Limestone Quarry (31 rooms)', roomOrCondition: 'Excavated Hollow & Auction Block 4-room Silver Key wing', whyMissed: 'Excavated Hollow sits physically hidden underneath another room on the 3D map.' },
  { id: 'rm-04-cathedral', zone: 'Great Cathedral (34 rooms)', roomOrCondition: 'Convent Room (L2), Where Darkness Spreads (L1 Cloudstone), Flayed Confessional, Monk’s Leap', whyMissed: 'Where Darkness Spreads is reachable ONLY by riding the Cloudstone down from L2 An Arrow into Darkness.' },
  { id: 'rm-05-mines-b2', zone: 'Abandoned Mines B2 (29 rooms)', roomOrCondition: 'Gold-Key connector (Undercity West Sinner’s Corner → Bandits’ Hollow)', whyMissed: 'Contains zero treasure chests, making it invisible to chest-only sweeps.' },
  { id: 'rm-06-catacombs-snowfly', zone: 'Catacombs (18) & Snowfly (26)', roomOrCondition: 'Elevated crate-puzzle door (Rodent-Ridden Chamber), Alchemists’ Lab, Snowfly dead-ends', whyMissed: 'Non-Euclidean forest exits & elevated crate ledges hide several countable rooms.' },
  { id: 'rm-07-roof-99', zone: 'Great Cathedral Roof (2 rooms)', roomOrCondition: 'Dome & Paling (Rooms #360 & #361)', whyMissed: 'Max display at L4 The Atrium save point is 99% (359/361); 100% triggers only upon finishing the Roof!' },
];
