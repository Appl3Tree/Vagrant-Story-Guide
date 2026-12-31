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
      'Clear the non-revisitable Manor tutorial (does NOT count toward the 361 Leá Monde rooms), loot all 5 initial Wine Cellar chests, grind your first 2 Battle Abilities on the Blackmarket Training Dummy, and defeat Minotaur (Chamomile Sigil + Degenerate/Heal) and Dullahan.',
    steps: [
      'Complete Duke Bardorba’s Manor (Manor Courtyard Crimson Blades & Wyvern tutorial — keep Fandango as your early Edged base) to enter Leá Monde.',
      'Loot Worker’s Breakroom (Tovarisch + Save Circle), The Reckoning Room (Seventh Heaven Crossbow), and Blackmarket of Wines (Cure Potion + Save Circle) en route to The Gallows.',
      'Clear the 2-second timed lever door in The Rich Drown in Wine (smash 1 crate, place the top crate beside the NE ledge, pull lever, and dash straight through the north door).',
      'Defeat Minotaur in The Gallows (target Head with Fandango — 2 hits disable Giga Rush!) for Chamomile Sigil, Grimoire Guerir (Heal), and Grimoire Debile (Degenerate), then open Gallows Chest #1.',
      'Dummy Chain Trick: After unlocking Battle Abilities, chain the Human Training Dummy in Blackmarket of Wines until your Battle Abilities menu hits the unlock threshold, step south to Room of Rotten Grapes to kill a Bat (unlocks ability #1), and repeat once more for ability #2!',
      'Unlock the north door in Smokebarrel Stair with Chamomile Sigil, defeat Mandel in Room of Cheap Red Wine for his Bronze Rapier (charge its PP on undead immediately!), and defeat Dullahan in The Hero’s Winehall.',
    ],
    roomRoute: [
      'Entrance to Darkness (N) → Worker’s Breakroom [Save, Chest #1; later Affinity Dummy] (N) → Hall of Struggle [Heal Trap on E wall; stack 2 crates] (N) → Smokebarrel Stair [N door needs Chamomile Sigil; go S].',
      'Wine Guild Hall [Save & Container; defeat Goodwin & Sackheim; ride Cloudstone to SE exit] → Wine Magnate’s Chambers [jump Gust Trap 2 tiles before NE door] → Fine Vintage Vault [sheathe weapon to climb 3-crate stack, jump middle ridge, kill Arbalist] (N).',
      'Chamber of Fear [quake reshapes room] → detour W to The Reckoning Room [Chest #2] → back E to Chamber of Fear (N) → A Laborer’s Thirst [crate onto tower base] (N) → The Rich Drown in Wine [2-second lever] (N) → Room of Rotten Grapes [crate onto platform] (N).',
      'Blackmarket of Wines [Save, Chest #3; Human Dummy spawns after Minotaur] (N) → The Gallows [BOSS: Minotaur → Chamomile Sigil + Heal + Degenerate; Chest #4].',
      'Backtrack to Smokebarrel Stair → use Chamomile Sigil on N door → Room of Cheap Red Wine [defeat Mandel for Bronze Rapier] (N) → Room of Cheap White Wine [stay on ledge, hit heads] (N) → The Greedy One’s Den [2× Silver Wolves] (N) → The Hero’s Winehall [BOSS: Dullahan; Chest #5] (N to Catacombs).',
    ],
    puzzles: [
      {
        room: 'A Laborer’s Thirst',
        solution: 'Climb to the central high ground, pick up the top crate, set it at the base of the stone tower, stand on it, and jump-grab the tower top.',
      },
      {
        room: 'The Rich Drown in Wine (2-Second Lever)',
        solution: 'Clear enemies first, smash one crate, carry the remaining top crate next to the NE raised platform, climb up, pull the lever (opens N door for exactly 2 seconds), drop off immediately, and run north.',
      },
      {
        room: 'Room of Rotten Grapes',
        solution: 'Kill the Bats, smash one crate, carry the topmost crate to the raised platform, climb atop it, and exit north.',
      },
    ],
    chests: [
      { room: 'Worker’s Breakroom', lock: 'Unlocked', contents: 'Tovarisch (Hand Axe [B] + Wooden Grip [0]), Buckler [W|0], Leather Glove [L], Vera Bulb ×5, Cure Bulb ×5.' },
      { room: 'The Reckoning Room', lock: 'Unlocked', contents: 'Seventh Heaven (Gastraph Bow [B] + Simple Bolt [0]), Reinforced Glove [L], Vera Root ×3, Cure Root ×3.' },
      { room: 'Blackmarket of Wines', lock: 'Unlocked', contents: 'Cure Potion, Cure Bulb ×5.' },
      { room: 'The Gallows (Chest #1)', lock: 'Unlocked', contents: 'Pelta Shield [W|1], Vera Bulb ×3, Yggdrasil’s Tears ×15.' },
      { room: 'The Hero’s Winehall', lock: 'Unlocked', contents: 'Rusty Nail (Spear [B] + Spiculum Pole [1]), Braveheart Gem, Cure Bulb ×3.' },
    ],
    pickups: [
      { id: 'pk-01-chamomile', name: 'Chamomile Sigil, Grimoire Guerir (Heal) & Grimoire Debile (Degenerate)', location: 'Wine Cellar — The Gallows (1st visit)', category: 'grimoire' },
      { id: 'pk-01-gallows-chest', name: 'Mandel’s Rapier [B], Rusty Nail + Braveheart Gem & Gallows Chest #1', location: 'Room of Cheap Red Wine, Hero’s Winehall & The Gallows', category: 'gear' },
    ],
    bosses: [
      {
        name: 'Minotaur',
        zoneAndClass: 'The Gallows · Beast · 278 HP / 5 MP',
        threats: 'Giga Rush (long-reach club can hit the entry ledge!).',
        strategy: [
          'Do NOT camp the ledge with Seventh Heaven — charge in close with Fandango (Edged) and strike the Head.',
          '2 Head hits disable Giga Rush; 4–5 total hits finish the fight. Drops Chamomile Sigil, Heal, and Degenerate.',
        ],
      },
      {
        name: 'Dullahan',
        zoneAndClass: 'The Hero’s Winehall · Evil · 185 HP / 25 MP',
        threats: 'Drain Heart; Abdomen is a trap (48 EVA / 128 CEV)!',
        strategy: [
          'Cast Degenerate, equip Mandel’s Rapier (Piercing, ideally PP-charged), and chain the Arms (0 Piercing DEF, low 48 CEV) instead of the Abdomen.',
          'Defend sword swings with Impact Guard; one charged 8-hit Heavy Shot / Gain Life chain (or two uncharged chains) drops him. Drops Grimoire Lux (Spirit Surge) + Elixirs.',
        ],
      },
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
      'Collect the Pink Squirrel Blunt starter and endgame-tier Soul Kiss Silver Dagger, beat the 30-second Ghost mini-boss, unlock Workshop #1 (Work of Art: Wood/Leather/Bronze), grab Fixate in Alchemists’ Laboratory, and defeat Golem (Prostasia) and Dragon (Analyze).',
    steps: [
      'In Catacombs — Persecution Hall, use a crate on the west wall to reach the elevated Rodent-Ridden Chamber doorway (Pink Squirrel Blunt club + Cross Guard [1] grip; notorious 100% Map miss!).',
      'Defeat the Ghost mini-boss in The Lamenting Mother within its 30-second timer (Impact Guard blocks Spiral Shock; loot Shandy Gaff chest before leaving — returning to Shrine to the Martyrs triggers an earthquake that splits the floor!).',
      'Climb the west Push Crate wall in Hall of Dying Hope for Bandits’ Hideout → loot Soul Kiss (Silver Scramasax — elite Piercing/Light weapon all the way to endgame!), then solve The Bloody Hallway’s 7-step crate/roll-stone puzzle.',
      'Open Workshop #1: Work of Art (The Withered Spring — Wood, Leather, Bronze); reassemble Fandango’s Scimitar onto Cross Guard [1] + Braveheart Gem, then head south to The Beast’s Domain (2× Lizardmen → Lily Sigil + Antidote) to unlock the east Sanctum door.',
      'In Sanctum, enter Alchemists’ Laboratory (from Priests’ Confinement SW bookshelf jump) for Bosom Cleaver, Dragonite Gem, and Grimoire Halte (Fixate — essential for Cathedral Cloudstones!).',
      'Defeat Golem in Hall of Sacrilege (Blunt to Body → guaranteed Prostasia!) and Dragon in The Cleansing Chantry (stand directly under chest/head with Soul Kiss + Braveheart + Prostasia → guaranteed Analyze!).',
    ],
    roomRoute: [
      'Catacombs: Hall of Sworn Revenge [Save, Container, Heal Trap W of circle; later Undead Dummy] (N) → The Last Blessing [Hellhound AoE Fire Breath] (N) → The Weeping Corridor [skirt Freeze Trap] (N) → Persecution Hall [detour W elevated crate door → Rodent-Ridden Chamber Chest #6] → back E (N).',
      'Shrine to the Martyrs [N door rusted shut; go E] → The Lamenting Mother [30s MINI-BOSS: Ghost; Chest #7] → return W to Shrine to the Martyrs [earthquake unlocks N door] (N) → Hall of Dying Hope [detour W Push Crate → Bandits’ Hideout Chest #8 Soul Kiss] → back E (E).',
      'The Bloody Hallway [7-step puzzle] (E) → Faith Overcame Fear (E) → The Withered Spring [Save; E door needs Lily Sigil; N → Workshop #1 Work of Art] → go S to Repent, O ye Sinners [detour W → The Reaper’s Victims locked battle for fixed 3× Cure Bulbs] (S) → The Last Stab of Hope [W connects to far ledge of Lamenting Mother] (S) → Hallway of Heroes (S) → The Beast’s Domain [step on SE dais → 2× Lizardmen → Lily Sigil].',
      'Return N to The Withered Spring → use Lily Sigil on E door → Sanctum: Prisoners’ Niche [crate puzzle] (E) → Corridor of the Clerics (E) → Priests’ Confinement [Heal Trap on small table; jump SW bookshelf to S ledge] → Alchemists’ Laboratory [Chest #9 Fixate + Dragonite] (W).',
      'The Academia Corridor [detour W → Theology Classroom locked room] (S) → Shrine of the Martyrs (S) → Hallowed Hope (E) → Hall of Sacrilege [BOSS: Golem → Prostasia].',
      'Backtrack to Corridor of the Clerics (N) → Advent Ground (E) → Passage of the Refugees [Cloudstone + Spear vs Lizardman] (W) → Advent Ground upper ledge [Save] (N) → The Cleansing Chantry [BOSS: Dragon → Analyze] (N) → Stairway to the Light (N to Town Center West).',
    ],
    puzzles: [
      {
        room: 'Catacombs — Persecution Hall & Bandits’ Hideout',
        solution: 'Persecution Hall: smash 1 crate, place the other against the W wall to climb to Rodent-Ridden Chamber (stack 2 crates inside for chest). Hall of Dying Hope: push Push Crate to W wall + set Carry Crate on top. Bandits’ Hideout: smash NE Push Crate, push Roll Stone to wall to climb, then push upper Push Crate W ×1 for Soul Kiss chest.',
      },
      {
        room: 'Catacombs — The Bloody Hallway (7 Steps)',
        solution: '1) Place northmost Crate atop another Crate. 2) Climb the third Crate and lift the top Crate onto high ground. 3) On low E ground, push Roll Stone N ×1. 4) On high ground, push Roll Stone S ×1, then 5) E ×1 so it drops onto the lower Roll Stone. 6) Place the upper Crate atop the 2 Roll Stones. 7) Jump to exit ledge.',
      },
      {
        room: 'Sanctum — Prisoners’ Niche & Passage of the Refugees',
        solution: 'Prisoners’ Niche: break northmost Push Crate; push next Push Crate S ×1 (3 in a row); set one Carry Crate on each end, stand between them, stack S Carry Crate onto N Carry Crate, and jump-grab the wall. Passage of the Refugees: break middle Push Crate, place Carry Crate at N wall, climb, ride Cloudstone while sniping Lizardman with Rusty Nail.',
      },
    ],
    chests: [
      { room: 'Catacombs — Rodent-Ridden Chamber', lock: 'Unlocked', contents: 'Pink Squirrel (Goblin Club [I] + Wooden Grip [0]), Cross Guard [1], Cuirass [L], Long Boots [L], Iocus Gem, Mana Root ×3, Cure Bulb ×3.' },
      { room: 'Catacombs — The Lamenting Mother', lock: 'Unlocked', contents: 'Shandy Gaff (Broad Sword [B] + Swept Hilt [0]), Knuckles [B], Elixir of Queens.' },
      { room: 'Catacombs — Bandits’ Hideout', lock: 'Unlocked', contents: 'Soul Kiss (Scramasax [S] + Swept Hilt [0]), Targe [B|1], Knuckles [B], Bear Mask [L], Haeralis Gem, Spirit Orison ×3, Eye of Argon ×3.' },
      { room: 'Sanctum — Alchemists’ Laboratory', lock: 'Unlocked', contents: 'Bosom Cleaver (Langbedeve [B] + Sand Face [1]), Dragonite Gem, Grimoire Halte (Fixate).' },
    ],
    pickups: [
      { id: 'pk-02-work-of-art', name: 'Workshop #1: Work of Art (Wood, Leather, Bronze) & Soul Kiss [S]', location: 'Catacombs — The Withered Spring & Bandits’ Hideout', category: 'workshop' },
      { id: 'pk-02-prostasia-analyze', name: 'Grimoire Halte (Fixate), Ameliorer (Prostasia) & Analyse (Analyze)', location: 'Sanctum — Alchemists’ Lab, Hall of Sacrilege & Cleansing Chantry', category: 'grimoire' },
    ],
    bosses: [
      {
        name: 'Ghost (30-Second Timer)',
        zoneAndClass: 'Catacombs — The Lamenting Mother · Phantom · 66 HP / 130 MP',
        threats: 'Degenerate, Mind Blast, Spiral Shock; teleports between fixed spots (timer disappears Ghost if missed).',
        strategy: [
          'Light-affinity foe — skip Spirit Surge and ambush its fixed warp points with Fandango (Edged).',
          'Impact Guard blocks Spiral Shock cleanly. Loot the chest before triggering the Shrine earthquake.',
        ],
      },
      {
        name: '2× Lizardmen',
        zoneAndClass: 'Catacombs — The Beast’s Domain · Dragon · 240 HP / 26 MP each',
        threats: 'Long-reach polearms; fight starts midway into room (step onto SE dais for positioning).',
        strategy: [
          'Equip Piercing Rapier and focus one Lizardman’s Arms/Body (0 CEV on Body!) at a time.',
          'Drops Lily Sigil, Iron Spear + Spiculum Pole [1], Glaive [B], and Grimoire Antidote.',
        ],
      },
      {
        name: 'Golem',
        zoneAndClass: 'Sanctum — Hall of Sacrilege · Evil · 240 HP / 15 MP',
        threats: 'Granite Punch (blockable with Impact Guard).',
        strategy: [
          'Hug directly under its armpits (forces shuffle-back), cast Degenerate, and chain Body with Blunt (Pink Squirrel or Bosom Cleaver).',
          'Guaranteed Grimoire Ameliorer (Prostasia) + Elixir of Dragoons.',
        ],
      },
      {
        name: 'Dragon',
        zoneAndClass: 'Sanctum — The Cleansing Chantry · Dragon · 480 HP / 0 MP',
        threats: 'Thermal Breath (AoE), Tail Attack, Bite; immune to Degenerate! Tail is a high-evade trap.',
        strategy: [
          'Equip Soul Kiss [S] + Braveheart Gem (Dragonite works too), cast Prostasia on Ashley, and hug right against its chest underneath its Head — this completely prevents Thermal Breath!',
          'Chain Head and Impact Guard Bites/Tail Attacks. Guaranteed Grimoire Analyse.',
        ],
      },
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
      'Unlock Workshop #2 (The Magic Hammer: Bronze/Iron), defeat Duane’s squad for Crimson Key + Magnolia Frau [S] + Unlock/Explosion, forge a Hagane Rapier, and sweep Abandoned Mines B1 (Wyvern, Fire Elemental, Ogre, and all 4 chests).',
    steps: [
      'Open Workshop #2: The Magic Hammer (Town Center West — The Rene Coastroad: Bronze & Iron). Step east to Rue Mal Fallde to trigger the blocked-street cutscene, then head south from Rue Vermillion to Tircolas Flow.',
      'Defeat Sarjik, Bejart, and Duane in Tircolas Flow for Crimson Key, guaranteed Magnolia Frau (Silver Wizard Staff + Sand Face [1]), Grimoire Demolir (Explosion), and Grimoire Clef (Unlock)!',
      'Workshop Prep: Combine Mandel’s Rapier [B] + Sarjik’s Rapier [I] at The Magic Hammer to forge a Hagane Rapier [H] (crucial for Earth Dragon in Snowfly Forest!).',
      'Unlock the west door on Rue Vermillion with Crimson Key → traverse City Walls West (3 rooms) → enter Abandoned Mines B1.',
      'In Mines B1: defeat the Mimic & cast Unlock in Miners’ Resting Hall (Stinger + Salamander Ruby + Eureka!), clear Coal Mine Storage (Trap Clear behind chest → Undine Jasper + Fern Sigil), defeat Wyvern (Hyacinth Sigil + Pyro Guard), clear the 15-second run in The Passion of Lovers, loot Rust in Peace (Unlock → Salamander Ring + Frost Fusion!), and defeat Fire Elemental & Ogre.',
      'Silver Key Revisit Reminder: Once you claim the Silver Key in Temple of Kiltia (Stop 8), teleport back to Mines B1 — The Dark Tunnel → north to Everwant Passage → Mining Regrets for White Cargo (Damascus Voulge [D] — KEEP it to slash Damascus Brandestoc forging steps!).',
    ],
    roomRoute: [
      'Town Center West: Rue Vermillion [Save] (E) → The Rene Coastroad [S → Workshop #2 The Magic Hammer; E outcrop has Heal Trap] (W to Rue Mal Fallde cutscene) → back to Rue Vermillion (S) → Tircolas Flow [BOSS: Duane, Bejart & Sarjik → Crimson Key + Magnolia Frau + Unlock + Explosion].',
      'Return to Rue Vermillion → use Crimson Key on W door → City Walls West: Students of Death (S) → The Gabled Hall [kill Zombie Knights to unlock] (S) → Where the Master Fell (S).',
      'Abandoned Mines B1: Dreamer’s Entrance [Stirges] (S) → The Crossing [Save; later Beast Dummy] → W detour: Miners’ Resting Hall [Mimic + Chest #10 Unlock → Eureka] → back E → E detour: Conflict and Accord (S) → The End of the Line [locked room] (S) → The Earthquake’s Mark [skirt Eruption trap 2 tiles before E door] (E) → Coal Mine Storage [step behind chest for Trap Clear; Chest #11 Fern Sigil + Undine Jasper].',
      'Back to The Crossing (S) → The Suicide King (S) → The Battle’s Beginning [BOSS: Wyvern → Hyacinth Sigil] (S) → What Lies Ahead? (S) → The Fruits of Friendship [Cloudstone + Push Crate] (N) → The Earthquake’s Mark (upper) → use Hyacinth Sigil on S door.',
      'The Passion of Lovers [15-second sprint straight through] → The Hall of Hope [ignore Hellhound if not 1-chained] → The Dark Tunnel [Save] → N detour: Everwant Passage [Silver Key door → Mining Regrets Chest #13 White Cargo Voulge [D] once you have Silver Key!] → E detour: Rust in Peace [Mimic + Chest #12 Unlock → Salamander Ring + Frost Fusion].',
      'From The Dark Tunnel (S) → The Smeltry [BOSS: Fire Elemental] (S) → Clash of Hyaenas [crates + Cloudstone] (S) → Greed Knows no Bounds (S) → Live Long and Prosper [use Fern Sigil] (S) → Pray to the Mineral Gods (S) → Traitor’s Parting [BOSS: Ogre → Terra Guard] (S) → Escapeway exit (emerges at Town Center West — Rue Bouquet).',
    ],
    puzzles: [
      {
        room: 'Abandoned Mines B1 — The Fruits of Friendship',
        solution: 'Ride the Cloudstone across the pit. Stand south of the crates, push the top Push Crate N ×1, then E all the way to the wall, and climb up.',
      },
      {
        room: 'Abandoned Mines B1 — Clash of Hyaenas',
        solution: 'Stack the 2 Carry Crates beside the pit, jump onto the Cloudstone as it aligns, leap to the far ledge, smash 1 Push Crate, climb the tower, and jump to the exit ledge.',
      },
    ],
    chests: [
      { room: 'Abandoned Mines B1 — Miners’ Resting Hall', lock: 'Unlock Spell', contents: 'Stinger (Guisarme [B] + Sand Face [1]), Quad Shield [B|1] + Salamander Ruby, Ring Mail [B], Ring Leggings [B], White Queen Gem, Grimoire Visible (Eureka), Cure Bulb ×5.' },
      { room: 'Abandoned Mines B1 — Coal Mine Storage', lock: 'Unlocked', contents: 'Ring Sleeve [B], Chain Coif [B], Undine Jasper Gem, Fern Sigil.' },
      { room: 'Abandoned Mines B1 — Rust in Peace', lock: 'Unlock Spell', contents: 'Chain Sleeve [B], Salamander Ring, Manabreaker Gem, Elixir of Sages, Grimoire Undine (Frost Fusion).' },
      { room: 'Abandoned Mines B1 — Mining Regrets (Silver Key Revisit)', lock: 'Unlocked', contents: 'White Cargo (Voulge [D] + Winged Pole [0]), Polaris Gem, Mana Potion ×3. KEEP Voulge [D] for NG+ Brandestoc [D]!' },
    ],
    pickups: [
      { id: 'pk-03-magic-hammer', name: 'Workshop #2: The Magic Hammer (Bronze, Iron) & Magnolia Frau [S]', location: 'The Rene Coastroad & Tircolas Flow (Duane)', category: 'workshop' },
      { id: 'pk-03-crimson-key', name: 'Crimson Key, Hyacinth/Fern Sigils, Unlock, Eureka & White Cargo [D]', location: 'Tircolas Flow & Abandoned Mines B1', category: 'key' },
    ],
    bosses: [
      {
        name: 'Duane, Bejart & Sarjik',
        zoneAndClass: 'Town Center West — Tircolas Flow · Human · 265 / 190 / 180 HP',
        threats: 'Duane casts Explosion Lv. 1 & Poison Mist from the upper slope; high 192 CEV across every limb; Silver staff hits Light affinity!',
        strategy: [
          'Hold at the bottom of the slope: drop Sarjik (Edged) first, then Bejart (Piercing or Edged + Degenerate) when he descends.',
          'Cast Prostasia, rush point-blank up the slope (blocks Explosion!), and land single Edged hits or Vile Scar to Duane’s Head (stops spells) then Legs (Shadow Guard blocks his Silver staff). Drops Crimson Key, Magnolia Frau [S], Rapier [I], Guisarme [B], Unlock & Explosion.',
        ],
      },
      {
        name: 'Wyvern',
        zoneAndClass: 'Mines B1 — The Battle’s Beginning · Dragon · 340 HP / 0 MP',
        threats: 'Fire Breath; agile flanking movement.',
        strategy: [
          'Slot Dragonite on Edged weapon (or Blunt for Body), Salamander Ruby on shield, equip Fireproof, cast Prostasia + Degenerate.',
          'Circle closely to hit the Tail (stays close enough to suppress Fire Breath). Drops Hyacinth Sigil + Pyro Guard.',
        ],
      },
      {
        name: 'Fire Elemental',
        zoneAndClass: 'Mines B1 — The Smeltry · Phantom · 320 HP / 140 MP',
        threats: 'Fireball, Flame Sphere Lv. 1; Arms have high Chain Evade.',
        strategy: [
          'Slot Undine Jasper into Blunt weapon, Salamander Ruby in shield, equip Salamander Ring, cast Frost Fusion + Degenerate.',
          'Chain Body (avoid Arms) for a 1–2 chain kill. Drops Flame Sphere + Mana Tonic.',
        ],
      },
      {
        name: 'Ogre',
        zoneAndClass: 'Mines B1 — Traitor’s Parting · Beast · 540 HP / 35 MP',
        threats: 'Heavy swings; high Chain Evade everywhere EXCEPT Chest.',
        strategy: [
          'Equip Piercing weapon + Salamander Ruby, cast Prostasia + Degenerate, and chain Chest exclusively.',
          'Use Impact Guard on swings. Drops Grimoire Rempart (Terra Guard) + Elixir of Kings.',
        ],
      },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-04-undercity-west-snowfly',
    order: 4,
    phaseId: 'act2-city',
    phaseLabel: 'Act II · Undercity West & Snowfly Forest',
    zoneBadge: 'Undercity West (28) · Snowfly Forest (26) · Walls South (5)',
    title: 'Undercity West, Full 26-Room Snowfly Forest Maze & Bronze Key',
    summary:
      'Traverse southern Town Center West into Undercity West (Giant Crab → Luft Fusion), follow the verified 26-room Snowfly Forest sweep (Earth Dragon → Bronze Key; Grissom & Dark Crusader → Magic Ward!), and clear the 20-second City Walls South gate.',
    steps: [
      'From Rue Bouquet, visit Villeport Way (scene), loop north via Tircolas Flow Cloudstone → Rue Mal Fallde → Magic Hammer (forge Hagane blades/armor!) → Rue Sant D’alsa upper ledge → Dinas Walk → Villeport Way gate into Undercity West.',
      'In Undercity West, check Sewer of Ravenous Rats (Silver Key door for later) before heading south to Underdark Fishmarket (Giant Crab → Luft Fusion), then follow The Sunless Way → Remembering Days of Yore → Where the Hunter Climbed into Snowfly Forest.',
      'Snowfly Forest (26 countable rooms, Paling hides map): Follow the complete 100% loop in Room-by-Room Navigation below so you visit EVERY dead-end clearing (Traces of the Beast, The Birds and the Bees, The Giving Trees, The Woodcutter’s Run, The Wolves’ Choice, Howl of the Wolf King, The Hollow Hills, The Silent Hedges) AND farm Faerie Wings from Ichthious!',
      'Defeat Earth Dragon in Return to the Land (Terra Ward + Terra Guard → Luft Fusion under Head with Hagane Rapier + Dragonite → Bronze Key & Aero Guard!).',
      'Loot Forest River (Djinn Amber, Sylphid Ring, Knuckle Guard [2], Invigorate + Save/Container) and defeat Dark Crusader + Father Grissom in Hewn from Nature (DO NOT attack ally Sydney; drop Dark Crusader’s Legs first → use its dropped Tarnish on Grissom → guaranteed Magic Ward & Soil Fusion!).',
      'Exit via The Wood Gate into City Walls South: beat the 20-second timed battle in Swords for the Land (2× Lizardman + Blood Lizard), unlatch the north shortcut in In Wait of the Foe back to Town Center West, and continue east to The Keep.',
    ],
    roomRoute: [
      'Town West (South) & Undercity West I: Rue Bouquet [Save] (W) → Glacialdra Kirk Ruins [S → Rue Sant D’alsa → W Villeport Way scene; N → Tircolas Flow Cloudstone → NE Rue Mal Fallde → E The Rene Coastroad/Magic Hammer] → return to Rue Sant D’alsa upper ledge → Dinas Walk → Villeport Way gate down → The Bread Peddler’s Way (E) → Way of the Mother Lode [E detour: Sewer of Ravenous Rats] (S) → Underdark Fishmarket [BOSS: Giant Crab] (S) → The Sunless Way [Save; E dead-end Hall of Poverty / Washing-Woman’s Way] (W) → Remembering Days of Yore (S) → Where the Hunter Climbed (S to Snowfly Forest).',
      'Snowfly Forest 18-Room Quick Route (Story Only): Faerie Circle (S) → The Hunt Begins (S) → Which Way Home (E) → The Wounded Boar (E) → Golden Egg Way (E) → Fluttering Hope (S) → Return to the Land [Earth Dragon] (S) → The Spirit Trees (N) → They Also Feed (W) → The Yellow Wood (S) → Where Soft Rains Fell (S) → Forest River [Chest #14] (NE) → Lamenting to the Moon (N) → Running with the Wolves (E) → You Are the Prey (N) → The Secret Path (N) → Hewn from Nature [Grissom + Dark Crusader, Chest #15] (N) → The Wood Gate (N).',
      'Snowfly Forest 26-Room 100% Map Sweep (Part 1, Rooms 1–16): The Faerie Circle [Save] (S) → The Hunt Begins (S) → Which Way Home (E) → The Wounded Boar (E) → Golden Egg Way (E) → Fluttering Hope (S) → Return to the Land [Earth Dragon → Bronze Key] (N back to Fluttering Hope, then E) → Traces of the Beast (E) → The Yellow Wood (E) → They Also Feed (E) → The Birds and the Bees (E) → The Giving Trees (W) → The Spirit Trees (N) → They Also Feed (W) → The Yellow Wood (S) → Where Soft Rains Fell [Fire Elemental] (S) → Forest River [Save, Container, Chest #14] (NE).',
      'Snowfly Forest 26-Room 100% Map Sweep (Part 2, Rooms 17–26): Lamenting to the Moon (W) → The Wolves’ Choice (W) → The Woodcutter’s Run (E) → The Wolves’ Choice (E) → Lamenting to the Moon (E) → Howl of the Wolf King (S) → The Hollow Hills (E) → Running with the Wolves [Fire Elemental] (E) → You Are the Prey (E) → The Silent Hedges (E) → Lamenting to the Moon (N) → Running with the Wolves (E) → You Are the Prey (N) → The Secret Path (N) → Hewn from Nature [Grissom + Dark Crusader, Chest #15] (N) → The Wood Gate [Save] (N to City Walls South).',
      'City Walls South: The Weeping Boy (E) → Swords for the Land [20-second timed room: 2× Lizardman + Blood Lizard] (E) → In Wait of the Foe [unlatch N shortcut, continue E] → Where Weary Riders Rest (E) → The Boy’s Training Room [later Dragon Dummy!] (E to The Keep).',
    ],
    chests: [
      { room: 'Snowfly Forest — Forest River', lock: 'Unlocked', contents: 'Knuckle Guard [2], Circle Shield [H|1], Djinn Amber Gem, Chain Mail [I], Sylphid Ring, Nightkiller Gem, Acolyte’s Nostrum ×3, Grimoire Agilite (Invigorate).' },
      { room: 'Snowfly Forest — Hewn from Nature', lock: 'Unlocked', contents: 'Corpse Reviver (Firangi [I] + Cross Guard [1]), Circle Shield [B|1], Sylphid Topaz Gem, Demonia Gem, Vera Tonic ×3, Cure Bulb ×3.' },
    ],
    pickups: [
      { id: 'pk-04-bronze-key', name: 'Bronze Key, Luft Fusion, Aero Guard, Invigorate, Tarnish & Magic Ward', location: 'Underdark Fishmarket, Return to the Land, Forest River & Hewn from Nature', category: 'key' },
    ],
    bosses: [
      {
        name: 'Giant Crab',
        zoneAndClass: 'Undercity West — Underdark Fishmarket · Beast · 420 HP / 0 MP',
        threats: 'Aqua Bubble, Tidal Rush; Mouth has high Chain Evade.',
        strategy: [
          'Unequip Salamander Ring! Slot Salamander Ruby on Blunt weapon, Undine Jasper on shield; equip Impact Guard, Aqua Ward & Numbing Claw.',
          'Chain Arms (not Mouth) and finish with Numbing Claw to lock it down. Drops Grimoire Sylphe (Luft Fusion).',
        ],
      },
      {
        name: 'Earth Dragon',
        zoneAndClass: 'Snowfly Forest — Return to the Land · Dragon · 510 HP / 0 MP',
        threats: 'Acid Breath, Tail Attack.',
        strategy: [
          'Equip Hagane Rapier [H] + Dragonite Gem, White Queen on shield, Terra Ward on Defense, and cast Terra Guard while sprinting under its Head.',
          'Once positioned under the Head, cast Luft Fusion and chain Head to melt it safely. Drops Bronze Key + Grimoire Parebrise (Aero Guard).',
        ],
      },
      {
        name: 'Father Grissom & Dark Crusader (with ally Sydney)',
        zoneAndClass: 'Snowfly Forest — Hewn from Nature · Human (280 HP) & Evil (380 HP)',
        threats: 'Grissom’s Thunderburst Lv. 2 (deadly Air AoE), Drain Mind; Dark Crusader self-buffs.',
        strategy: [
          'Do NOT attack Sydney (he casts Heal & Prostasia if nearby). Equip Sylphid Ring + Windbreak; slot Djinn Amber on Piercing weapon, cast Luft Fusion + Invigorate + Degenerate on Dark Crusader, and chain its Legs (lowest CEV 32; Dulling Impact stops buffs).',
          'Dark Crusader drops Angel Wing [H] + Grimoire Deteriorer (Tarnish). Swap Djinn Amber to shield, use an Edged weapon, read/cast Tarnish on Grissom, and hug close to chain his Legs. Grissom drops Shillelagh [H], Grimoire Annuler (Magic Ward!), and Soil Fusion.',
        ],
      },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-05-keep-town-south-east',
    order: 5,
    phaseId: 'act2-city',
    phaseLabel: 'Act II · The Keep, Town South & Town East',
    zoneBadge: 'The Keep (7) · Town South (8) · Walls East (5) · Town East (10)',
    title: 'The Keep (Keane’s Crafts), Mandrake/Cattleya Sigils & Town East Workshops',
    summary:
      'Make a quick detour into Iron Maiden B1 The Cauldron (NO Iron Key needed!) for Mandrake Sigil & Exorcism, unlock Keane’s Crafts (first Hagane forge!), beat Rosencrantz, grab Cattleya Sigil from Dark Elemental in Undercity West, and open Junction Point & Metal Works.',
    steps: [
      'From The Keep — The Soldier’s Bedding, take the unlocked south door into Iron Maiden B1 (The Cage → The Cauldron) RIGHT NOW to defeat the timed Wraith + 2× Gargoyles for Mandrake Sigil + guaranteed Grimoire Exsorcer (Exorcism)!',
      'Walk east across the 4 Keep Time Trial halls (8 sealed sigil doors for later) to The Warrior’s Rest, unlock Workshop #3: Keane’s Crafts (Bronze, Iron, Hagane — attach Knuckle Guard [2] to your Piercing weapon!), save, and defeat Rosencrantz at the north exit.',
      'In Town Center South: unlatch Valdiman Gates shortcut, use Mandrake Sigil at Rue Aliano → The House Khazabas (cast Unlock for Grimoire Muet / Silence) → Zebel Walk → Rue Valnac → enter City Walls East.',
      'Descend City Walls East (5 rooms, unlatch Rue Valnac shortcut in The Invaders are Found) into Undercity West — Fear of the Fall: defeat Dark Elemental for Cattleya Sigil + Grimoire Meteore (Meteor), then loot The Children’s Hideout (Sweet Death Silver Shamshir + Grimoire Dissiper / Dispel) and step north via Corner of Prayers → Hope Obstructed → Work, Then Die (remember NOT to drop one-way into Bandits’ Hollow yet, or come back to finish Town South!).',
      'Single-Cycle Spawn Alert (City Walls North — From Boy to Hero): Once you open City Walls North (with Iron Key in Stop 6), Blood Lizards drop top armor/weapons (the 2nd lizard spawns at >=220 HP) until you beat Tieger & Neesa AND enter Limestone Quarry from Undercity West — then the Phantom Dummy permanently replaces them for that cycle!',
      'In Town Center East (reached after Mines B2 in Stop 6): open Workshop #4: Junction Point (Rue Crimnade, Cattleya Sigil — Wood through Hagane) and Workshop #5: Metal Works (Rue Fisserano — ONLY Cycle 1 Silver & Damascus forge!). After Temple of Kiltia (Stop 8), jump north from Plateia Lumitar to loot Gharmes Walk [Chest Key → Klondike + Angel Pearl] and The House Gilgitte [Ribsplitter + Dragonhead + 5× Faerie Wings].',
    ],
    roomRoute: [
      'The Keep & Cauldron Detour: The Soldier’s Bedding [detour S → Iron Maiden B1 The Cage → The Cauldron MINI-BOSS: Wraith + 2× Gargoyles → Mandrake Sigil + Exorcism; return N] → A Storm of Arrows (E) → Urge the Boy On (E) → A Taste of the Spoils (E) → Wiping Blood from Blades (E) → The Warrior’s Rest [Save; Chest #16 needs Chest Key later; E → Workshop #3 Keane’s Crafts] → N door [MINI-BOSS: Rosencrantz].',
      'Town Center South & City Walls East: Forcas Rise [detour W → Valdiman Gates Save & unlatch shortcut] (SE) → Rue Aliano [use Mandrake Sigil] → The House Khazabas [Chest #17 Unlock] → Zebel Walk [jump gap] → Rue Valnac → City Walls East: Train and Grow Strong [NG+ Rood Inverse door S] (N) → The Squire’s Gathering (N) → The Invaders are Found [unlatch W shortcut to Rue Valnac] (N) → The Dream Weavers (N) → The Cornered Savage (down).',
      'Undercity West (South Side): Fear of the Fall [BOSS: Dark Elemental → Cattleya Sigil + Meteor] → Sinner’s Corner [Save] → detour W to The Children’s Hideout [Chest #18 Sweet Death + Dispel] → detour E to Corner of Prayers [E door = NG+ Gold Key] → N to Hope Obstructed → Work, Then Die [Mines B2 room #25! Return S before one-way drop].',
      'Return via City Walls East → Rue Valnac → Forcas Rise [climb rooftops, sheathe weapon, jump to NE roof] (E) → Rue Faltes → Rue Morgue [use Bronze Key to enter Abandoned Mines B2!].',
      'Town Center East (entered from Undercity West — Tears from Empty Sockets after Mines B2): Rue Lejour [Save] (N) → Kesch Bridge [Save; E connects to City Walls North] (W) → Rue Crimnade [use Cattleya Sigil W → Workshop #4 Junction Point; lower N door] → Rue Fisserano [Workshop #5 Metal Works; climb ledge W] → Shasras Hill Park [use Bronze Key on gate down to Undercity East!].',
      'Town Center East North Wing (after exiting Temple of Kiltia at Plateia Lumitar): Plateia Lumitar [Save] (jump N) → Gharmes Walk [Evil Dummy; Chest #20 Chest Key] (E) → The House Gilgitte [Chest #21; unlatch E door back to Rue Crimnade].',
    ],
    chests: [
      { room: 'The Keep — The Warrior’s Rest (Revisit w/ Chest Key)', lock: 'Chest Key', contents: 'Sweet Sorrow (Francisca [I] + Gendarme [2]), Tower Shield [I|1], Death Queen Gem, Sallet [H], Sorcerer’s Reagent ×3.' },
      { room: 'Town Center South — The House Khazabas', lock: 'Unlock Spell', contents: 'Eye of Argon ×10, Grimoire Muet (Silence).' },
      { room: 'Undercity West — The Children’s Hideout', lock: 'Unlocked', contents: 'Sweet Death (Shamshir [S] + Knuckle Guard [2]), Footman’s Mace [H], Steel Bolt [1], Spiked Shield [I|1], White Queen Gem, Sallet [H], Undine Bracelet, Speedster Gem, Grimoire Dissiper (Dispel).' },
      { room: 'Undercity West — Larder for a Lean Winter (Iron Key Revisit)', lock: 'Unlocked', contents: 'Balin’s Revenge (Tabar [H] + Heavy Grip [1]), Vambrace [H], Elixir of Sages, Alchemist’s Reagent ×5, Clematis Sigil.' },
      { room: 'Town Center East — Gharmes Walk (After Temple of Kiltia)', lock: 'Chest Key', contents: 'Klondike (Falchion [S] + Power Palm [3]), Round Shield [S|2], Angel Pearl Gem, Sorcerer’s Reagent.' },
      { room: 'Town Center East — The House Gilgitte (After Temple of Kiltia)', lock: 'Unlocked', contents: 'Ribsplitter (Khukuri [H] + Power Palm [3]), Dragonhead, Faerie Wing ×5, Audentia.' },
    ],
    pickups: [
      { id: 'pk-05-keane-junction-metal', name: 'Workshops #3–#5: Keane’s Crafts, Junction Point & Metal Works', location: 'The Keep & Town Center East', category: 'workshop' },
      { id: 'pk-05-sigils-south', name: 'Mandrake Sigil (+ Exorcism) & Cattleya Sigil (+ Meteor)', location: 'Iron Maiden B1 Cauldron & Undercity West Fear of the Fall', category: 'sigil' },
    ],
    bosses: [
      {
        name: 'Wraith & 2× Gargoyles (Timed)',
        zoneAndClass: 'Iron Maiden B1 — The Cauldron · Phantom (120 HP) & Evil (120 HP ×2)',
        threats: 'Wraith casts Silence, Mind Blast & Reaper’s Scythe under timer; Gargoyle Wings have 50% CEV.',
        strategy: [
          'Rush Wraith first with Edged/Light (ignore Silence if it lands); then switch to Piercing/Earth (or Fire) and target Gargoyle Arms (avoid Wings!).',
          'Guaranteed Mandrake Sigil + Grimoire Exsorcer (Exorcism).',
        ],
      },
      {
        name: 'Rosencrantz',
        zoneAndClass: 'The Keep — The Warrior’s Rest (N exit) · Human · 480 HP / 25 MP',
        threats: 'Completely immune to ALL magic; high CEV (128); uses Sword Break Arts (Aqua Ward vs Cherry Ronde, Shadow Guard vs Papillon Reel).',
        strategy: [
          'Slot Djinn Amber + Sylphid Topaz on Piercing weapon (Knuckle Guard), cast Prostasia + Invigorate on Ashley, and target Right Arm (Air weak, 10).',
          'Alternatively, Fire-aligned L2 Break Art (Vile Scar + Salamander Ruby) hits his Fire-weak Body.',
        ],
      },
      {
        name: 'Dark Elemental',
        zoneAndClass: 'Undercity West — Fear of the Fall · Phantom · 380 HP / 160 MP',
        threats: 'Dark Chant, Meteor Lv. 1.',
        strategy: [
          'Equip Soul Kiss [S] (Light) + Braveheart, Manabreaker on shield, Demonscale Defense, cast Prostasia + Invigorate + Magic Ward + Degenerate.',
          'Chain Body for rapid kill. Drops Cattleya Sigil (unlocks Junction Point!) + Grimoire Meteore (Meteor).',
        ],
      },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-06-undercity-east-teleport',
    order: 6,
    phaseId: 'act2-city',
    phaseLabel: 'Act II · Undercity East',
    zoneBadge: 'Undercity East (13) · Walls North (6) · Gallows Revisit',
    title: 'Undercity East — Teleportation (Lich), Iron Key, Nightstalker & Banish',
    warningNote:
      'RAREST NON-BOSS GRIMOIRE: Grimoire Banish drops ONLY from the Harpy in Undercity East (Arms Against Invaders) at 13/255 (~5.10%)! Also defeat the Lich in Bazaar of the Bizarre to automatically learn Teleportation (no Grimoire exists!).',
    summary:
      'Enter Undercity East via Town Center East (Shasras Hill Park, Bronze Key), claim Herakles, learn Teleportation from the Lich, grab Iron Key, Enlighten (Nightstalker), Leadbones & Stock Sigil, sweep Iron Key doors (Clematis Sigil!), farm Banish, and revisit Wine Cellar — The Gallows for Chest #2!',
    steps: [
      'Enter Undercity East from Shasras Hill Park (Bronze Key): farm Quicksilvers in Hall to a New World if you want extra Silver Daggers, then defeat Harpy in Place of Free Words for guaranteed Grimoire Intensite (Herakles — core STR buff!).',
      'Defeat the Lich in Bazaar of the Bizarre (keep Magic Ward up, rush Arms!) to automatically learn Teleportation (15 + 4 × Circles MP; fast-travel across all visited Save Circles!) + Eulelia Sigil & Agales’ Chain.',
      'From Noble Gold and Silk, go west to Weapons Not Allowed (Magic Ward vs Lich) for the Iron Key + Grimoire Nuageux (Psychodrain), then unlock the east Iron Key door to A Knight Sells his Sword.',
      'Head south to Gemsword Blackmarket to defeat Nightstalker — the ONLY enchanted armor whose Abdomen is the sole chainable part (0 CEV; all other limbs = 255 CEV!) — for Melissa Sigil & Grimoire Eclairer (Enlighten!), then grab Stock Sigil & Grimoire Tardif (Leadbones!) in Sale of the Sword.',
      'Iron Key Sweep: Exit north via City Walls North (30-second Dark Elemental room in Destruction and Rebirth → From Boy to Hero → Kesch Bridge), warp to Undercity West — The Sunless Way → Remembering Days of Yore (west Iron Key door) → Larder for a Lean Winter for the Clematis Sigil!',
      'Use Clematis Sigil at City Walls North — From Boy to Hero → A Welcome Invasion → Undercity East (North): farm Harpy in Arms Against Invaders for Grimoire Banish (13/255, sole source!), hit Clear Trap along N wall of Catspaw Blackmarket for Aster Sigil + Stun Cloud, and beat Tieger & Neesa (focus Neesa!) on the return through Where Black Waters Ran.',
      'Stock Sigil + Chest Key Revisit: Once you have Chest Key (Stop 8), teleport to Wine Cellar — Blackmarket of Wines, unlock N door with Stock Sigil, defeat Minotaur Zombie (680 HP) in The Gallows, and open Gallows Chest #2 (Damascus Circle Shield [D|1] + Titan Malachite!).',
    ],
    roomRoute: [
      'Undercity East (South Wing): Hall to a New World [2× Quicksilver] (S) → Place of Free Words [MINI-BOSS: Harpy → Herakles] (S) → Bazaar of the Bizarre [BOSS: Lich → Teleportation + Eulelia Sigil] (E) → Noble Gold and Silk [W detour: Weapons Not Allowed Chest #22 → Iron Key + Psychodrain; use Iron Key on E door] → A Knight Sells his Sword [S detour: Gemsword Blackmarket BOSS: Nightstalker → Melissa Sigil + Enlighten → The Pirate’s Son → W to Sale of the Sword Chest #23 → Stock Sigil + Leadbones] → back to A Knight Sells his Sword (N).',
      'City Walls North (6 rooms): Traces of Invasion Past [Dark Elemental; Iron Key door] (N) → From Squire to Knight (N) → Be for Battle Prepared (N) → Destruction and Rebirth [30s timed Dark Elemental!] (N) → From Boy to Hero [farm Blood Lizards BEFORE entering Quarry; W → Kesch Bridge Save Circle; N door needs Clematis Sigil].',
      'Clematis Detour: Teleport to Undercity West — The Sunless Way (W) → Remembering Days of Yore [W Iron Key door] → Larder for a Lean Winter [Lich + 2× Dark Skeleton; Chest #19 Clematis Sigil].',
      'Undercity East (North Wing): Return to City Walls North — From Boy to Hero → use Clematis Sigil on N door → A Welcome Invasion (down) → The Greengrocer’s Stair (N) → Where Black Waters Ran (N) → Arms Against Invaders [farm Harpy for 13/255 Grimoire Banish!] (W) → Catspaw Blackmarket [N wall Clear Trap; Chest #24 Aster Sigil + Stun Cloud] → backtrack S through Where Black Waters Ran [BOSS: Tieger & Neesa] → exit S.',
      'Wine Cellar Revisit (with Stock Sigil + Chest Key): Teleport to Blackmarket of Wines → use Stock Sigil on N door → The Gallows [BOSS: Minotaur Zombie; Chest #25 Chest Key → Damascus Circle Shield!].',
    ],
    chests: [
      { room: 'Undercity East — Weapons Not Allowed', lock: 'Unlocked', contents: 'Mojito (Falchion [B] + Counter Guard [1]), Stone Bullet [1], Titan’s Ring, Grimoire Nuageux (Psychodrain), Iron Key.' },
      { room: 'Undercity East — Sale of the Sword', lock: 'Unlocked', contents: 'Ahlspies [1], Pushpaka, Grimoire Tardif (Leadbones), Stock Sigil.' },
      { room: 'Undercity East — Catspaw Blackmarket', lock: 'Unlocked', contents: 'Round Shield [H|2], Dark Queen Gem, Grimoire Paralysie (Stun Cloud), Aster Sigil.' },
      { room: 'Wine Cellar — The Gallows (Chest #2, Stock Sigil Revisit)', lock: 'Chest Key', contents: 'Circle Shield [D|1] + Titan Malachite Gem, Cure Potion ×3, Vera Potion.' },
    ],
    pickups: [
      { id: 'pk-06-teleport', name: 'Teleportation Spell (Auto — No Grimoire!) & Eulelia Sigil', location: 'Undercity East — Bazaar of the Bizarre (Lich)', category: 'grimoire' },
      { id: 'pk-06-herakles-banish', name: 'Iron Key, Herakles, Enlighten, Leadbones, Banish (13/255) & Melissa/Stock/Aster Sigils', location: 'Undercity East (All Rooms)', category: 'grimoire' },
    ],
    bosses: [
      {
        name: 'Harpy & Lich',
        zoneAndClass: 'Place of Free Words (Beast, 210 HP) & Bazaar of the Bizarre (Evil, 120 HP)',
        threats: 'Harpy casts Banish (instant KO!) & Blasphemous Howl; Lich warps and casts Radial Surge Lv. 1.',
        strategy: [
          'Cast Magic Ward before engaging Harpy; chain Legs with Light/Piercing (Soul Kiss) for a 1-chain kill → guaranteed Herakles.',
          'Keep Magic Ward active into Bazaar of the Bizarre; rush Lich and chain Arms for instant kill → automatic Teleportation + Eulelia Sigil + Agales’ Chain.',
        ],
      },
      {
        name: 'Nightstalker',
        zoneAndClass: 'Undercity East — Gemsword Blackmarket · Evil · 260 HP / 110 MP',
        threats: 'Degenerate, Tarnish; Arms, Chest & Legs all have 255 Chain Evade!',
        strategy: [
          'ONLY enchanted armor whose Abdomen is the right target (0 CEV, 50 EVA)! Equip Piercing Light/Physical (Soul Kiss + Braveheart + Demonia).',
          'Cast Prostasia + Invigorate on Ashley, Degenerate + Tarnish on Nightstalker, and end chains with Dulling Impact to force wasted Magic Cancel turns. Drops Melissa Sigil + Enlighten!',
        ],
      },
      {
        name: 'Tieger & Neesa',
        zoneAndClass: 'Undercity East — Where Black Waters Ran · Human · 540 HP & 450 HP',
        threats: 'Tieger uses Great Axe Break Arts, Degenerate & Silence; Neesa uses Heavy Mace Break Arts (Quickshock Numbs!) & Heal.',
        strategy: [
          'Battle ends as soon as EITHER falls — focus Neesa (lower HP and lower CEV)!',
          'Equip Physical Edged/Piercing (Titan Malachite + Braveheart + Haeralis), Haeralis + Powerfist on shield, Absorb Damage + Ward Defense; buff Prostasia + Herakles and chain Neesa’s Body.',
        ],
      },
      {
        name: 'Minotaur Zombie (Stock Sigil Revisit)',
        zoneAndClass: 'Wine Cellar — The Gallows · Undead · 680 HP / 0 MP',
        threats: 'Giga Rush; high CEV on limbs.',
        strategy: [
          'Equip Edged Fire weapon (Ifrit Carnelian + Salamander Ruby + Braveheart), buff Prostasia + Herakles, cast Leadbones, and chain Body.',
          'Drops Rune Earrings (and 13/255 chance at Iron Hand of Light on repeat kills!). Open Gallows Chest #2 afterward.',
        ],
      },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-07-mines-b2-quarry',
    order: 7,
    phaseId: 'act3-cathedral',
    phaseLabel: 'Act III · Abandoned Mines B2 & Limestone Quarry',
    zoneBadge: 'Mines B2 (29) · Limestone Quarry (31)',
    title: 'Abandoned Mines B2 & Limestone Quarry (All 9 Chests & Hidden Rooms)',
    summary:
      'Navigate Abandoned Mines B2’s 3-minute chase (Earth Elemental & Sky Dragon → Tearose Sigil!) and sweep ALL 31 Limestone Quarry rooms — including BOTH East and West branches from The Ore Road, hidden Excavated Hollow, the 4-room Silver Key wing, and NG+ Companions in Arms.',
    steps: [
      'Chronology Note: You actually traverse Abandoned Mines B2 right after Town Center South (via Rue Morgue Bronze Key door) to reach Undercity West — The Crumbling Market → Town Center East; then return with Iron Key (Delusions of Happiness) & Chest Key (Hidden Resources), and enter Limestone Quarry from Undercity West — The Sunless Way (Iron Key)!',
      'Mines B2 3-Minute Chase (from Treaty Room): Grab BOTH side-room chests during a loot pass (Acolyte’s Burial Vault → Surging Balm; Suicidal Desires → Clear Trap on N wall → Barbut [S] + Gnome Bracelet) — let the timer reset you to Treaty Room if needed, then run the fast route (Treaty → Way of Lost Children E → Desire’s Passage E → Senses Lost N → Crossing of Blood E → Fool’s Gold, Fool’s Loss N → Tomb of the Reborn [Earth Elemental] → The Lunatic Veins E → Bandits’ Hollow)!',
      'From Bandits’ Hollow: defeat Sky Dragon in Dining in Darkness for Tearose Sigil (unlocks deeper Iron Maiden B1!) + Drain Mind, exit via Subtellurian Horrors (Fixate Cloudstone) to The Crumbling Market, and later return with Iron Key (Delusions of Happiness → Kris [D] + Spark Fusion) & Chest Key (Way of Lost Children W → Hidden Resources → Kudi [S] + Restoration).',
      'Limestone Quarry (31 rooms): Enter from Undercity West — The Sunless Way (Iron Key) → defeat Water Elemental in Dream of the Holy Land (Avalanche!) → unlock Aster Sigil door to The Ore Road.',
      '100% Map Trap — Sweep BOTH Forks from The Ore Road: Take the West loop (Atone for Eternity → Stair to Sanctuary → The Fallen Hall [timed 2× Ogre/Dullahan] → The Rotten Core) AND the East loop (The Air Stirs → Bonds of Friendship [Chest] → Bacchus is Cheap → Screams of the Wounded [timed 2× Dullahan] → The Ore-Bearers) to meet at The Dreamer’s Climb (Eulelia Sigil)!',
      'Map Traps #2 & #3: Check Excavated Hollow (east off Way Down — physically tucked underneath another room on the 3D map! Drops Elephant [3] top Axe/Mace/Staff grip + Flame Sphere!), defeat Snow Dragon (Edged Fire to Head → Aqua Guard), solve Tunnel of the Heartless (or Faerie Wing + Invigorate skip!), and after getting Silver Key in Temple of Kiltia sweep the 4-room Auction Block Silver Key wing (Ascension → Where the Serpent Hunts → Drowned in Fleeting Joy → Ants Prepare for Winter)!',
    ],
    roomRoute: [
      'Abandoned Mines B2 (Enter from Town South — Rue Morgue, Bronze Key): Corridor of Shade (E) → Revelation Shaft [Push/Carry Crate + Cloudstone] (S) → Gambler’s Passage (S) → The Miner’s End [BOSS: Air Elemental → Thunderburst] (S) → Treaty Room [Save].',
      'Mines B2 Timed Loot Pass (3:00 timer): Way of Lost Children [W → Hidden Resources Chest #27 w/ Chest Key later; go E] → Desire’s Passage [Cure Trap near E exit] (E) → Senses Lost (N) → Crossing of Blood (N) → The Abandoned Catspaw (W) → Hall of Contemplation (N) → Hall of the Empty Sconce (E) → Acolyte’s Burial Vault [Chest #28] → back W → S ×2 → The Fallen Bricklayer (S) → Cry of the Beast (S) → The Ore of Legend [W → Suicidal Desires Clear Trap N wall, Chest #29] → E → Lambs to the Slaughter [Heal Trap S wall] (E) → A Wager of Noble Gold (N) → Kilroy Was Here (N) → Fool’s Gold, Fool’s Loss (N) → Tomb of the Reborn [BOSS: Earth Elemental] (N) → The Lunatic Veins (E) → Bandits’ Hollow [Save; E Iron Key → Delusions of Happiness Chest #26; NW → Dining in Darkness BOSS: Sky Dragon → Tearose Sigil → Subtellurian Horrors → Undercity West Crumbling Market]. (Note: Room #25 Work, Then Die is reached from Undercity West — Corner of Prayers → Hope Obstructed!)',
      'Limestone Quarry (Enter from Undercity West — The Sunless Way, Iron Key): Dark Abhors Light [Save] (S) → Dream of the Holy Land [BOSS: Water Elemental → Avalanche; use Aster Sigil S] → The Ore Road [Save].',
      'Quarry West + East Loops (for 100% Map): Sweep W loop (Atone for Eternity → Stair to Sanctuary → The Fallen Hall → The Rotten Core → The Dreamer’s Climb) AND E loop (The Air Stirs [E → Bonds of Friendship Chest #30] → N Bacchus is Cheap → Screams of the Wounded → The Ore-Bearers → W The Dreamer’s Climb [Blue Magnetic stack; use Eulelia Sigil N]).',
      'Quarry Deep Wing: Sinner’s Sustenance (N) → The Timely Dew of Sleep [E Gold Key NG+ → Companions in Arms Chest #34 Curse!] (W) → The Auction Block [Save; N Silver Key wing: Ascension → Where the Serpent Hunts → Drowned in Fleeting Joy Chest #33 & Ants Prepare for Winter ↔ Temple of Kiltia] (W) → The Laborer’s Bonfire [W → Stone and Sulfurous Fire Chest #31 Drain Heart; reset blocks, use Melissa Sigil S] → Torture Without End [BOSS: Ogre Lord] → Way Down [Save; E → Excavated Hollow Chest #32 Elephant [3]!] (S).',
      'Quarry Exit: Parting Regrets (S) → Corridor of Tales (W) → Dust Shall Eat the Days [Cloudstone momentum jump] (N) → Hall of the Wage-Paying [BOSS: Snow Dragon → Aqua Guard] (N) → Tunnel of the Heartless [7-step puzzle or Faerie Wing skip] (N to Temple of Kiltia).',
    ],
    puzzles: [
      {
        room: 'Mines B2 — Revelation Shaft & Fool’s Gold, Fool’s Loss & Subtellurian Horrors',
        solution: 'Revelation Shaft: shove Push Crate over edge, smash top Carry Crate, stand on Push Crate and move remaining 2 Carry Crates opposite the far stack, climb, ride Cloudstone across. Fool’s Gold, Fool’s Loss: wait for the Cloudstone’s 3rd (closest southern) stop, ride to peak, jump north. Subtellurian Horrors: cast Fixate when Cloudstone aligns with the 2-crate stack.',
      },
      {
        room: 'Quarry — The Dreamer’s Climb & The Laborer’s Bonfire',
        solution: 'Dreamer’s Climb: jump to center island, stack S Blue Magnetic Block onto N Blue Magnetic Block (repels 1 tile higher!) to reach N ledge. Laborer’s Bonfire (to Stone & Sulfurous Fire): stack 2 Blue Magnetics at SW corner, jump to lowest platform, smash 3 Push Crates to climb W. On return (to Melissa door): stand on E edge, smash ONLY 1 Push Crate across from you, climb stack, jump to S ledge.',
      },
      {
        room: 'Quarry — Tunnel of the Heartless (7 Steps or Faerie Wing Skip)',
        solution: 'Faerie Wing Skip: pop Faerie Wing + cast Invigorate and jump straight across! Manual Solution: 1) Push lower Frictionless N. 2) Push upper Frictionless S onto it. 3) Push W Numbered Roll Stone E ×1. 4) Push other Numbered Roll Stone S ×2 past it. 5) Push Push Crate E ×1, N ×1, E ×5. 6) Stand on Frictionless stack; push Push Crate N ×3, W ×1 into gap. 7) Cast Invigorate and leap from just south of the Push Crate.',
      },
    ],
    chests: [
      { room: 'Abandoned Mines B2 — Delusions of Happiness (Iron Key)', lock: 'Unlocked', contents: 'Pirate’s Mate (Sabre Halberd [H] + Sarissa Grip [1]), Kris [D], Heater Shield [I|2] + Orion Gem, Swan Song, Vera Potion ×3, Grimoire Salamandre (Spark Fusion).' },
      { room: 'Abandoned Mines B2 — Hidden Resources', lock: 'Chest Key', contents: 'Eviscerator (Kudi [S] + Knuckle Guard [2]), Tower Shield [I|1], Breastplate [I], Fusskampf [H], Trinity Gem, Saint’s Nostrum ×3, Grimoire Mollesse (Restoration).' },
      { room: 'Abandoned Mines B2 — Acolyte’s Burial Vault', lock: 'Unlocked', contents: 'Affinity (Corcesca [H] + Spiculum Pole [0]), Framea Pole [2], Circle Shield [H|1] + Brainshield Gem, Gauntlet [H], Hellraiser Gem, Grimoire Vie (Surging Balm).' },
      { room: 'Abandoned Mines B2 — Suicidal Desires', lock: 'Unlocked', contents: 'Dog’s Nose (Footman’s Mace [H] + Sarissa Grip [1]), Target Bow [I], Barbut [S], Gnome Bracelet, Elixir of Queens, Vera Bulb ×3.' },
      { room: 'Limestone Quarry — Bonds of Friendship', lock: 'Unlocked', contents: 'Matador (Schiavona [H] + Counter Guard [1]), Cranequin [I], Side Ring [2], Brigandine [H], Rondanche [H], Lionhead, Snowfly Draught ×5, Grimoire Benir (Blessing).' },
      { room: 'Limestone Quarry — Stone and Sulfurous Fire', lock: 'Unlocked', contents: 'White Lady (Morning Star [H] + Runkasyle [2]), Balbriggan [B], Power Palm [3], Kite Shield [H|2], Silent Queen & Talos Feldspar Gems, Acolyte’s Nostrum ×3, Grimoire Egout (Drain Heart).' },
      { room: 'Limestone Quarry — Excavated Hollow', lock: 'Unlocked', contents: 'Angel Face (Balbriggan [H] + Heavy Grip [1]), Elephant [3] (best 3-slot Axe/Mace/Staff grip!), Casserole Shield [H|2], Missaglia [I], Beaded Anklet, Elixir of Queens, Grimoire Flamme (Flame Sphere).' },
      { room: 'Limestone Quarry — Drowned in Fleeting Joy (Silver Key Wing)', lock: 'Unlocked', contents: 'Falarica Bolt [1], Plate Glove [H], Elixir of Mages, Mana Potion ×5.' },
      { room: 'Limestone Quarry — Companions in Arms (NG+ Gold Key)', lock: 'Unlock Spell', contents: 'Death Sentence (Executioner [D] + Side Ring [2] + Balvus & Beowulf Gems), Spiral Pole [3], Casserole Shield [D|2] + Orlandu & Ogmius Gems, Close Helm [D], Plate Mail [D], Edgar’s Earrings, Grimoire Fleau (Curse).' },
    ],
    pickups: [
      { id: 'pk-07-quarry-rooms', name: 'Tearose Sigil, Spark Fusion, Surging Balm, Drain Heart, Elephant [3] & Curse (NG+)', location: 'Abandoned Mines B2 & Limestone Quarry', category: 'key' },
    ],
    bosses: [
      {
        name: 'Air Elemental & Earth Elemental',
        zoneAndClass: 'Mines B2 — The Miner’s End & Tomb of the Reborn · Phantom · 380 HP / 160 MP each',
        threats: 'Thunderburst Lv. 1 / Gaea Strike Lv. 1; Earth Elemental flees while the 3-minute clock ticks!',
        strategy: [
          'Air Elemental: Shield w/ Djinn Amber + Sylphid Topaz + Sylphid Ring + Windbreak; Soil Fusion on Blunt weapon → chain Body. Drops Thunderburst.',
          'Earth Elemental (fast timer kill!): Equip Staff + Djinn Amber + Gnome Bracelet + Terra Ward and cast Thunderburst Lv. 1 aiming high on chest to hit all 5 limbs simultaneously! Drops Gaea Strike.',
        ],
      },
      {
        name: 'Sky Dragon & Water Elemental',
        zoneAndClass: 'Mines B2 Dining in Darkness (Dragon, 670 HP) & Quarry Dream of the Holy Land (Phantom, 400 HP)',
        threats: 'Thunder Breath (Sky Dragon); Avalanche Lv. 1 (Water Elemental).',
        strategy: [
          'Sky Dragon: Piercing + Dragonite + Soil Fusion + Invigorate; Sylphid Ring + Windbreak; hug under Head and chain! Drops Tearose Sigil + Drain Mind.',
          'Water Elemental: Equip Staff + Ifrit Carnelian/Salamander Rubies, cast Enlighten + Spark Fusion, and aim Flame Sphere at armpits to hit all 5 limbs for a 1-cast kill! Drops Avalanche.',
        ],
      },
      {
        name: 'Ogre Lord & Snow Dragon',
        zoneAndClass: 'Quarry Torture Without End (Beast, 565 HP) & Hall of the Wage-Paying (Dragon, 720 HP)',
        threats: 'Tornado, Clearance, Surging Balm (Ogre Lord); Frost Breath (Snow Dragon — Head is weak to EDGED, not Piercing!).',
        strategy: [
          'Ogre Lord: Piercing Fire (Ifrit Carnelian + Salamander Rubies), Spark Fusion + Herakles + Degenerate → chain Body. Drops Agales’ Chain.',
          'Snow Dragon: EDGED Fire weapon + Spark Fusion + Herakles + Leadbones (Marid Aquamarine on shield); hug under Head and chain! Drops Aqua Guard.',
        ],
      },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-08-kiltia-iron-maiden-b1',
    order: 8,
    phaseId: 'act3-cathedral',
    phaseLabel: 'Act III · Iron Maiden B1 & Temple of Kiltia',
    zoneBadge: 'Iron Maiden B1 (23) · Temple of Kiltia (8)',
    title: 'Iron Maiden B1 (Chest Key, 2 Sigils) & Temple of Kiltia (Silver Key & Kali)',
    summary:
      'Use the Tearose Sigil (from Mines B2 Sky Dragon — NOT the Iron Key!) in Iron Maiden B1 — The Cauldron to reach Spanish Tickler (Wyvern Knight → Chest Key #14!), Kalmia/Columbine Sigils, and all 4 B1 stat-wine chests; then clear Temple of Kiltia for the Silver Key and Kali.',
    steps: [
      'Iron Maiden B1 Entry Clarification: Reaching The Cauldron from The Keep — The Soldier’s Bedding requires NO key (1st visit Wraith drops Mandrake Sigil + guaranteed Exorcism). Unlock the south door in The Cauldron with the Tearose Sigil (from Mines B2 Sky Dragon) to enter deeper B1!',
      'In Iron Maiden B1: defeat Wraith + 2× Mummies in Starvation (Kalmia Sigil + Poison Mist), loot The Wheel (Unlock → Djinn Amber + Valens) & The Judas Cradle (Unlock → Ifrit Carnelian + Prudens), and defeat Wyvern Knight in Spanish Tickler (525 HP / 150 INT — immune to magic cheese; disc-verified Tail weak to Piercing `-25`, CEV 16!) for the Chest Key (Title #14 Hoard-Finder!).',
      'Continue down Bootikens to Burial (Iron Golem → Columbine Sigil) and The Ducking Stool (Marid Aquamarine + Virtus), then climb back out via Bootikens (7-step Magnetic puzzle), The Pear, The Branks (Chest Key → Dao Moonstone + Volare!), and Wooden Horse.',
      'Pre-Cathedral Chest Key Sweep: Open The Keep — The Warrior’s Rest, Wine Cellar — The Gallows Chest #2 (Stock Sigil), and Mines B2 — Hidden Resources before heading to Temple of Kiltia!',
      'Temple of Kiltia (8 rooms): Cross The Dark Coast (angled jump west, or warp across from Quarry — Way Down!), defeat Last Crusader in Hall of Prayer (Dulling Impact stops self-buffs → Clearance!), solve Those who Drink the Dark (14-step crate puzzle), and defeat Minotaur Lord in The Chapel of Meschaunce (Edged Light/Silver to Chest; repeat kills drop Hagane Hand of Light at 8/255!) for the Silver Key chest.',
      'Immediately use Silver Key on the east door of Those who Drink the Dark to sweep the 4-room Quarry Silver Key wing (Drowned in Fleeting Joy chest), then solve The Resentful Ones (2 puzzles; Faerie Wing skips Puzzle 1!), unlock the Silver Key door, defeat Kali (6-limb weakness table!), and emerge at Plateia Lumitar.',
    ],
    roomRoute: [
      'Iron Maiden B1 (Enter from The Keep — The Soldier’s Bedding): The Cage (down) → The Cauldron [use Tearose Sigil on S door!] → Wooden Horse [drop S] → Starvation [MINI-BOSS: Wraith + 2× Mummy → Kalmia Sigil + Poison Mist] → The Breast Ripper [E → The Wheel Chest #36 Unlock; W → The Branks Chest #39 once you have Chest Key] (S) → The Pear [drop E → The Judas Cradle Chest #37 Unlock; Cloudstone momentum jump W].',
      'Iron Maiden B1 Lower Loop: The Whirlygig (N) → Spanish Tickler [BOSS: Wyvern Knight → Chest Key!] (E) → Heretic’s Fork (E) → The Chair of Spikes (E) → Blooding (S) → Bootikens [drop S] → Burial [BOSS: Iron Golem → Columbine Sigil] → Burning [Cloudstone; dodge Terra Thrust trap on landing!] → Cleansing the Soul [N → The Garotte → Hanging Steel Key door for NG+!] (W) → The Ducking Stool [Chest #38].',
      'Iron Maiden B1 Exit Climb: Backtrack to Bootikens [7-step Blue Magnetic climb] → The Pear [stack 2 crates at NE corner -1 tile S, leap to Cloudstone, climb Roll Stone to pier] → The Breast Ripper [W → The Branks Chest #39 w/ Chest Key!] (N) → Starvation (N) → Wooden Horse [Roll Stone + Crate climb] (N) → The Cauldron → The Cage → The Keep.',
      'Temple of Kiltia (Enter from Limestone Quarry — Tunnel of the Heartless): The Dark Coast [Save & Container; angled W jump] (N) → Hall of Prayer [MINI-BOSS: Last Crusader → Clearance] (E) → Those who Drink the Dark [14-step crate puzzle; E Silver Key door ↔ Quarry 4-room wing] (N) → The Chapel of Meschaunce [MINI-BOSS: Minotaur Lord; Chest #35 Silver Key!].',
      'Temple of Kiltia Exit: Back to Hall of Prayer [now Water Elemental + Nightstalker] (W) → The Resentful Ones [2 puzzles; use Silver Key] → Those who Fear the Light [Air Elemental + 2× Gremlin; low-HP spawns Gremlins w/ Tabar [D]] (N) → Chamber of Reason [BOSS: Kali] (N) → Exit to City Center [Cloudstone to Town Center East — Plateia Lumitar!].',
    ],
    puzzles: [
      {
        room: 'Iron Maiden B1 — Bootikens (7-Step Magnetic Climb) & Wooden Horse',
        solution: 'Bootikens: 1) Stand in E gully between Magnetic Blocks. 2) Set Blue Block W of you onto Blue Block S of you. 3) Move westmost Blue Block into the gully. 4) Stand on lower floating Blue Block, lift higher Blue Block 1 tile E of highest Frictionless Block. 5) Place floating Blue Block onto W Blue Block. 6) Stand on highest Frictionless Block, lift top Blue Block to N wall. 7) Jump to ledge. Wooden Horse: push southmost Roll Stone E ×3, N ×1; push highest Roll Stone W ×1; carry Crate to N wall.',
      },
      {
        room: 'Temple of Kiltia — Those who Drink the Dark (14 Steps)',
        solution: '1) Smash N crate of the 2 middle-level crates. 2) Drop in, push remaining middle crate S ×1 into hole. 3) Push top crate of E 2-stack W onto it, then 4) S ×5, E ×2. 5) Smash W crate of N crates; push remaining crate E ×1 ("Slider"). 6) Push S crate N ×5 across Slider onto floor ("A"). 7) Push Slider W ×1. 8) Push A N ×5. 9) Push Slider E ×1. 10) Push remaining S crate E ×1, N ×3 across Slider ("B"). 11) Smash Slider. 12) Push B N ×4 against A. 13) Push top-level crate ("Z") N ×1, E ×1 onto B, N ×1 onto A, W ×1 onto ledge. 14) Push Z all the way N to the exit wall and climb.',
      },
      {
        room: 'Temple of Kiltia — The Resentful Ones (2 Puzzles + Skips)',
        solution: 'Puzzle 1 (or Faerie Wing straight off Push Crate stack!): Push E Numbered Stone N ×2, W ×1; push other Stone N ×1, E ×1, S ×1; push Frictionless E, N, E (just N of Push Crates); shove top Push Crate onto Frictionless and jump. Puzzle 2 (Quick Skip: roll Numbered Stone N or E of Push Crates, push a Push Crate onto it, and jump to exit ledge; Full Solution: Stone N ×1, W ×3 → S Frictionless W → top Push Crate N ×1 → Stone N ×2 → N Frictionless W → lower Push Crate E ×1, N ×2, W ×1 → upper Push Crate N ×2 onto N Frictionless).',
      },
    ],
    chests: [
      { room: 'Temple of Kiltia — The Chapel of Meschaunce', lock: 'Unlocked', contents: 'Frost Maiden (Mjolnir [H] + Runkasyle [2]), Sonic Bullet [1], Ghost Hound, Cure Potion ×2, Mana Potion ×2, Silver Key.' },
      { room: 'Iron Maiden B1 — The Wheel', lock: 'Unlock Spell', contents: 'Bull Shot (Griever [H] + Bhuj Type [3]), Baselard [H], Djinn Amber Gem, Valens.' },
      { room: 'Iron Maiden B1 — The Judas Cradle', lock: 'Unlock Spell', contents: 'Sonora (Bastard Sword [H] + Power Palm [3]), Bullova [H], Ifrit Carnelian Gem, Prudens.' },
      { room: 'Iron Maiden B1 — The Ducking Stool', lock: 'Unlocked', contents: 'Red Viking (Khora [H] + Power Palm [3]), Pole Axe [H], Marid Aquamarine Gem, Virtus.' },
      { room: 'Iron Maiden B1 — The Branks', lock: 'Chest Key', contents: 'Balalaika (Double Blade [H] + Bhuj Type [3]), Bec de Corbin [H], Dao Moonstone Gem, Volare.' },
    ],
    pickups: [
      { id: 'pk-08-chest-key', name: 'Chest Key (#14 Hoard-Finder) & Silver Key', location: 'Iron Maiden B1 Spanish Tickler & Kiltia Chapel of Meschaunce', category: 'key' },
      { id: 'pk-08-exorcism', name: 'Kalmia & Columbine Sigils, Clearance & 4 Stat Wines', location: 'Iron Maiden B1 & Temple of Kiltia', category: 'sigil' },
    ],
    bosses: [
      {
        name: 'Wyvern Knight',
        zoneAndClass: 'Iron Maiden B1 — Spanish Tickler · Dragon · 525 HP / 0 MP · 150 INT',
        threats: 'Fire Breath; 150 INT blocks magic cheese; Body has 240 CEV.',
        strategy: [
          'Disc Type weaknesses: Tail is weakest to Piercing (-25, tiny 16 CEV!), Head is weak to Blunt (-5, 128 CEV), Neck/Body weak to Edged (-5/-10, high 192/240 CEV).',
          'Best Physical/Fire affinities (40/41): equip Piercing weapon w/ Braveheart + Ifrit Carnelian (or Physical gems), Salamander Ring, cast Spark Fusion + Invigorate + Degenerate/Leadbones, and circle behind to shred the Tail! Drops Chest Key (#14 Hoard-Finder!).',
        ],
      },
      {
        name: 'Iron Golem',
        zoneAndClass: 'Iron Maiden B1 — Burial · Evil · 420 HP / 0 MP',
        threats: 'Granite Punch; extremely weak to Air (18) + Blunt (-20 on Chest!).',
        strategy: [
          'Slot both Djinn Ambers into your Blunt weapon, cast Prostasia + Herakles + Degenerate, and chain Chest for 100+ opening hits. Drops Columbine Sigil.',
        ],
      },
      {
        name: 'Last Crusader & Minotaur Lord',
        zoneAndClass: 'Kiltia Hall of Prayer (Evil, 480 HP) & Chapel of Meschaunce (Beast, 540 HP)',
        threats: 'Last Crusader chains Herakles/Prostasia/Stun Cloud; Minotaur Lord hits hard with Giga Rush.',
        strategy: [
          'Last Crusader: Physical Edged (Titan Malachite + Talos Feldspar + Braveheart), Degenerate, and end an early Arm chain with Dulling Impact to silence buffs. Drops Grimoire Purifier (Clearance).',
          'Minotaur Lord: Weak to LIGHT (15)! Equip Silver Edged (Sweet Death) + Braveheart, Herakles + Prostasia + Leadbones → chain Chest. Repeat visits farm Hagane Hand of Light (8/255)!',
        ],
      },
      {
        name: 'Kali',
        zoneAndClass: 'Temple of Kiltia — Chamber of Reason · Human · 500 HP / 500 MP',
        threats: 'Caesar’s Thrust, Heaven’s Tear, Raven Eye, Tyrant’s Mace, Degenerate, Tarnish.',
        strategy: [
          '6-Limb Weaknesses: R.Arm [Axe] Earth (Edged/Piercing) · R.Arm [Sword] Water (Blunt/Piercing) · L.Arm [Mace] Air (Blunt/Edged) · L.Arm [Spear] Fire (Edged/Piercing) · Head Light · Legs Water/Dark.',
          'Fastest Cycle 1 kill: slot both Djinn Ambers + Braveheart on your Edged weapon, buff Prostasia + Herakles + Leadbones, and chain her L.Arm [Mace]!',
        ],
      },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-09-great-cathedral-puzzles',
    order: 9,
    phaseId: 'act3-cathedral',
    phaseLabel: 'Act III · Great Cathedral (B1–L4)',
    zoneBadge: 'Cathedral B1 (6) · L1 (9) · L2 (11) · L3 (5) · L4 (1)',
    title: 'Great Cathedral B1–L4 — All 9 Bosses, 4 Sigils, Cloudstone Puzzles & Atrium Prep',
    warningNote:
      'CRITICAL END-OF-RUN WIPE: ALL Misc. Items (Elixirs, Wines, Grimoires) in BOTH Inventory AND Container are DELETED when starting NG+! Consume every single Elixir, Stat Wine (Valens/Prudens/Virtus/Volare/Audentia), and unread Grimoire at L4 The Atrium BEFORE entering the Roof!',
    summary:
      'Before entering: sweep Gharmes Walk, The House Gilgitte, Mines B1 Mining Regrets (White Cargo Voulge [D]), and forge a high-INT Staff (e.g. Sage’s Cane [H]) with max PP! Then clear all 32 Cathedral rooms, 9 bosses, 4 Sigils (Calla, Laurel, Acacia, Palm), 3 chests, and 4 Cloudstone/block puzzles.',
    steps: [
      'Pre-Cathedral Prep: Open Gharmes Walk [Chest Key] & The House Gilgitte (north of Plateia Lumitar), warp to Mines B1 Everwant Passage (Silver Key → Mining Regrets for White Cargo Voulge [D]!), and forge your highest-INT Staff at Junction Point/Metal Works with full PP + Lv. 1–2 AoE Warlock spells for the 4 Elemental Daevas.',
      'B1 Boss Trio & Lifts: Descend from Into Holy Battle → Struggle for the Soul [Heal Trap!] → defeat Marid in Order and Chaos (activates The Victor’s Laurels lift!) → defeat Ifrit in Truth and Lies → defeat Iron Crab in Sanity and Madness (activates Into Holy Battle lift → L2 The Convent Room!).',
      'L1 Flayed Confessional & L2 Broken Vows: Ride Victor’s Laurels lift → Cracked Pleasures → W via Hieratic Recollections → defeat Djinn in The Flayed Confessional (activates Poisoned Chapel Cloudstone; smash corner crate & push other E ×2 for Fluted Armor/Glove chest!). Ride Cracked Pleasures NW lift → Free from Base Desires → Abasement from Above (W ledge) → defeat Flame Dragon in The Hall of Broken Vows (Blunt Water to Head → Calla Sigil!).',
      'L2 Lever + Hidden L1 Cloudstone Chest: Go N to Light and Dark Wage War (follow perimeter ledges around to pull NW lever — unlocks upper Heretics’ Story door!) → N to An Arrow into Darkness (Frictionless puzzle → Fluted Leggings/Glove chest) → ride Cloudstone DOWN to L1 Where Darkness Spreads (13-step bridge puzzle → Oval Shield [H|2] + Morlock Jet; leave E-wall Frictionless cube untouched to jump back onto Cloudstone!).',
      'Monk’s Leap, Maelstrom & Arch Dragon: From Hall of Broken Vows go W → He Screams for Mercy (colonade jump S → The Acolyte’s Weakness → L1 Monk’s Leap: kill Lich for Laurel Sigil + Explosion!; return & loop counter-clockwise N → Maelstrom of Malice: Magic Ward vs Lich Lord → activates upper Heretics’ Story Cloudstone!). Return via Order and Chaos → An Offering of Souls → Sin and Punishment [Save; watch Curse & Eruption traps!] → The Poisoned Chapel [Laurel Sigil] → defeat Arch Dragon in A Light in the Dark (Light affinity! Morlock Jets + Shadow Guard → Acacia Sigil!).',
      'Convent Room, Dao, Nightmare & L4 Atrium: Ride Into Holy Battle lift to L2 The Convent Room (100% Map room!) → Abasement from Above (Faerie Wing W around pillars) → Free from Base Desires lift → L3 The Wine-Lecher’s Fall → lower The Heretics’ Story (Fixate Cloudstones + ride 3rd Cloudstone fling, use Calla Sigil) → defeat Dao in Hopes of the Idealist (Palm Sigil!). Return to Hall of Broken Vows S (Acacia Sigil) → The Melodics of Madness (4-step puzzle, Palm Sigil) → defeat Nightmare in What Ails You, Kills You → ride lift → L3 Despair of the Fallen → upper The Heretics’ Story → Where the Soul Rots → L4 The Atrium (verify 99% = 359/361 Map in NG+ and drink EVERY Misc. item before the Roof!).',
    ],
    roomRoute: [
      'B1 Loop: L1 Into Holy Battle (stairs down W) → B1 Struggle for the Soul [Heal Panel Trap] → SW: Order and Chaos [BOSS: Marid → activates Victor’s Laurels lift] → back to Struggle → SE: Truth and Lies [BOSS: Ifrit] → NW: Sanity and Madness [BOSS: Iron Crab → activates Into Holy Battle lift] → S → S: The Victor’s Laurels [ride lift up to L1].',
      'L1 West & L2 Core: L1 Cracked Pleasures (W) → Hieratic Recollections (W) → The Flayed Confessional [BOSS: Djinn → activates Poisoned Chapel Cloudstone; Chest #40] → back to Cracked Pleasures [NW lift up] → L2 Free from Base Desires (S) → Abasement from Above [jump W ledge] → The Hall of Broken Vows [MINI-BOSS: Flame Dragon → Calla Sigil].',
      'L2 North & Hidden L1 Room: Light and Dark Wage War [perimeter ledges → pull NW lever!] (N) → An Arrow into Darkness [2-cube puzzle, Chest #41; ride Cloudstone DOWN] → L1 Where Darkness Spreads [13-step bridge puzzle, Chest #42; ride Cloudstone back UP] → return S to Hall of Broken Vows.',
      'L2 West Wing & L1 North Wing: He Screams for Mercy [S colonnade → The Acolyte’s Weakness → down to L1 Monk’s Leap: Lich → Laurel Sigil; return & loop counter-clockwise N → Maelstrom of Malice: Lich Lord → activates upper Heretics’ Story Cloudstone]. Return to B1 Order and Chaos (SE) → An Offering of Souls (up S) → L1 Sin and Punishment [Save & Container; beware Curse & Eruption traps!] (N) → The Poisoned Chapel [Cloudstone + Laurel Sigil] → A Light in the Dark [MINI-BOSS: Arch Dragon → Acacia Sigil].',
      'Convent Room & L3 Lower: Return to L1 Into Holy Battle [ride lift up!] → L2 The Convent Room (N) → Abasement from Above [Faerie Wing W around pillars] (N) → Free from Base Desires [lift up] → L3 The Wine-Lecher’s Fall [counter-clockwise to NW] (W) → The Heretics’ Story (lower) [Fixate 3 Cloudstones + 3rd-stone fling; use Calla Sigil W] → Hopes of the Idealist [BOSS: Dao → Palm Sigil].',
      'Final Ascent to L4: Return to L2 The Hall of Broken Vows [use Acacia Sigil S] → The Melodics of Madness [4-step puzzle; use Palm Sigil S] → What Ails You, Kills You [BOSS: Nightmare → activates lift] → L3 Despair of the Fallen (N) → The Heretics’ Story (upper) [ride Cloudstone N through lever-unlocked door] → Where the Soul Rots [lift up] → L4 The Atrium [Final Save Circle!].',
    ],
    puzzles: [
      {
        room: 'L1 The Flayed Confessional & L2 An Arrow into Darkness',
        solution: 'Flayed Confessional: smash corner Push Crate, shove remaining Push Crate E ×2, climb to chest. An Arrow into Darkness: 1) Push N Frictionless Block W, then S (stopper). 2) Push other Frictionless Block W ×2, S, E, S, W to reach chest.',
      },
      {
        room: 'L1 Where Darkness Spreads (13-Step Bridge Puzzle)',
        solution: '1) Drop into W pit; push top Push Crate W ×1. 2) Stand on it, push middle Push Crate E ×1. 3) Push the 2 E pit crates N ×1 each (aligned with blue stack). 4) Exit pit; push S Push Crate E ×1 ("B1"). 5) Push NE Frictionless S, W, S, W into pit. 6) Push N Push Crate ("B2") S ×1. 7) Push SE Frictionless W, S, W into pit. 8) Push B2 W ×1. 9) Push B1 W ×3. 10) Push SW Frictionless N, W. 11) Push NW Frictionless S, W. 12) Push B2 S ×1, W ×5. 13) Push B1 N ×1, W ×5 → cross bridge! Do NOT move the E-wall Frictionless cube (needed to jump back onto the Cloudstone).',
      },
      {
        room: 'L3 The Heretics’ Story (Lower) & L2 The Melodics of Madness',
        solution: 'Heretics’ Story: hold/release L2 to catch the instant Cloudstones align, cast Fixate to walk cleanly onto the 3rd Cloudstone, wait for Fixate to expire, and leap off the fast 3rd Cloudstone’s peak momentum to fling across to the Calla Sigil door! Melodics of Madness: 1) Push lower Frictionless S, W. 2) Push Push Crate E ×1. 3) Push upper Frictionless S ×3, E, S. 4) Climb it to the Palm Sigil door.',
      },
    ],
    chests: [
      { room: 'Great Cathedral L1 — The Flayed Confessional', lock: 'Unlocked', contents: 'Fluted Armor [H], Fluted Glove [H], Vera Potion ×3, Saint’s Nostrum.' },
      { room: 'Great Cathedral L2 — An Arrow into Darkness', lock: 'Unlocked', contents: 'Fluted Leggings [H], Fluted Glove [H], Eye of Argon ×5, Cure Potion.' },
      { room: 'Great Cathedral L1 — Where Darkness Spreads', lock: 'Unlocked', contents: 'Oval Shield [H|2] + Morlock Jet Gem, Burgonet [H], Mana Bulb ×5, Elixir of Queens.' },
    ],
    pickups: [
      { id: 'pk-09-cathedral-side', name: 'All 4 Cathedral Sigils (Calla, Laurel, Acacia, Palm) & 4 Hidden Side Rooms Mapped', location: 'Great Cathedral B1–L3', category: 'sigil' },
    ],
    bosses: [
      {
        name: '4 Elemental Daevas: Marid, Ifrit, Djinn & Dao',
        zoneAndClass: 'Order & Chaos · Truth & Lies · Flayed Confessional · Hopes of the Idealist · Phantom · 500 HP / 180 MP ea.',
        threats: 'Lv. 3 AoE Warlock spells (Avalanche, Flame Sphere, Thunderburst, Gaea Strike) & single-target nukes.',
        strategy: [
          'Equip your highest-INT Staff + Hellraiser + opposite-element gems, cast Enlighten, and blast multi-part AoE magic: Marid → Flame Sphere Lv. 2 (Ifrit Carnelian + Salamander Ruby); Ifrit → Avalanche Lv. 2 (Marid Aquamarine + Undine Jasper); Djinn → Gaea Strike Lv. 1 column (Dao Moonstone + Gnome Emerald); Dao → Thunderburst Lv. 2 (2× Djinn Amber; Dao flees, so melee/Air Break Art if it survives).',
        ],
      },
      {
        name: 'Iron Crab',
        zoneAndClass: 'B1 Sanity and Madness · Beast · 375 HP / 0 MP',
        threats: 'Aqua Bubble, Tidal Rush.',
        strategy: [
          'Blunt Fire weapon (Ifrit Carnelian + Salamander Ruby + Braveheart), Prostasia + Herakles + Degenerate → chain Body. Activates Into Holy Battle lift to Convent Room!',
        ],
      },
      {
        name: 'Flame Dragon',
        zoneAndClass: 'L2 The Hall of Broken Vows · Dragon · 750 HP / 0 MP',
        threats: 'Searing Breath, Tail Attack; Head is uniquely weak to BLUNT (0 vs 10 Edged / 13 Piercing)!',
        strategy: [
          'Equip Blunt Water weapon (Marid Aquamarine + Undine Jasper + Braveheart), Dragonite + Nightkiller on shield, Prostasia + Herakles + Leadbones/Curse → hug under Head and chain! Drops Calla Sigil.',
        ],
      },
      {
        name: 'Lich Lord',
        zoneAndClass: 'L2 Maelstrom of Malice · Evil · 285 HP / 320 MP',
        threats: 'Radial Surge Lv. 3, Curse, Drain Mind; teleports frequently.',
        strategy: [
          'Keep Magic Ward active at ALL times (slot Gain Magic if low on MP); chain Arms (low 32 CEV) with Light/Physical weapon. Activates upper Heretics’ Story Cloudstone!',
        ],
      },
      {
        name: 'Arch Dragon',
        zoneAndClass: 'L1 A Light in the Dark · Dragon · 790 HP / 0 MP',
        threats: 'Divine Breath (Light AoE that drains BOTH HP and MP! Spawns far away so it often fires once before you close in).',
        strategy: [
          'Rare LIGHT-affinity Dragon! Equip Edged Dark weapon (2× Morlock Jet + Braveheart), Angel Pearl + Dragonite on shield, Shadow Guard Defense; buff Prostasia + Herakles before closing under its Head (blocks further Divine Breath) and chain Head. Drops Acacia Sigil!',
        ],
      },
      {
        name: 'Nightmare',
        zoneAndClass: 'L2 What Ails You, Kills You · Phantom · 500 HP / 180 MP',
        threats: 'Meteor Lv. 3, Dark Chant, Curse; no Light/Dark Fusion spell exists.',
        strategy: [
          'Keep Magic Ward up! Equip Staff + Angel Pearl + Trinity + Hellraiser, cast Enlighten, and cast Radial Surge Lv. 1 (hits multiple parts) or finish with Light weapon. Activates lift to L3 Despair of the Fallen!',
        ],
      },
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
      'Pre-Roof Loadout (L4 The Atrium): Slot 2× Djinn Amber + Braveheart on your highest-STR Edged/Evil weapon (Form 1 & Form 2 strongly resist Light [80–90] & Dark [80–90]!), slot Nightkiller + Demonia (or 2× Demonia + Dark Queen) on a 1H Shield, equip Agales’ Chain, and set Ward + Shadow Guard + Demonscale on Defense.',
      'Form 1 (Dome — Evil, 540 HP / 90 MP): Cast Luft Fusion + Herakles + Magic Ward (prevents Dispel & Stun Cloud; use Gain Magic if MP runs dry) and chain Body (lowest CEV 96). Watch for Last Ascension at low HP.',
      'Form 2 (Paling — Evil, 666 HP / 666 MP): Stand centered and rotate camera until he flashes red (slows to attack); keep Magic Ward up against Apocalypse/Judgment/Curse and execute long chains on Body/Chest (low 32 CEV — avoid Arms, 128 CEV!), then Vera down afterward.',
      'Bloody Sin Counter (Combo LIGHT + DARK!): Guard with Shadow Guard or Demonscale as the camera zooms in close on Ashley’s face — OR frame-step with L2 while the camera looks down overhead and fire a 1H long-range (L1) Break Art as he passes directly over Ashley to CANCEL Bloody Sin completely! NEVER try this with a Crossbow (2H removes your shield!).',
      'Save Clear Game Data after the credits to start New Game+: Stats, Equipment, Container Gear/Gems, Learned Magic, Break Arts, Battle Abilities, Titles & Score carry over; Keys, Sigils, Map/Chests & ALL Misc. Items reset!',
    ],
    roomRoute: [
      'Great Cathedral L4 — The Atrium (ascend stairs) → Dome [Room #360 · Final Boss Form 1] → Paling [Room #361 · Final Boss Form 2 → Save Clear Game Data!].',
    ],
    pickups: [
      { id: 'pk-10-rood-inverse', name: 'Clear Game Data → Automatic Rood Inverse (Blood-Sin) Active!', location: 'Great Cathedral Roof Clear', category: 'key' },
    ],
    boss: {
      name: '[[SPOILER:Final Boss|Romeo Guildenstern → Dark Angel]]',
      zoneAndClass: 'Dome (540 HP / 90 MP) & Paling (666 HP / 666 MP) · Class: Evil',
      threats: 'Form 1: Dispel, Stun Cloud, Tarnish, Last Ascension. Form 2: Apocalypse, Judgment, Curse, Fire Storm, Acid Flow, Thunderbolt, and Bloody Sin (combo Light + Dark AoE!).',
      strategy: [
        'Form 1: Cast Luft Fusion + Herakles + Magic Ward (never use Light/Dark weapons — 80–90 resistance!); chain Body.',
        'Form 2: Keep Magic Ward active; chain Chest/Body (32 CEV, avoid 128-CEV Arms) with Heavy Shot/Temper/Raging Ache when he flashes red.',
        'Bloody Sin is a combo Light + Dark attack: guard with Shadow Guard/Demonscale + Nightkiller & Demonia shield gems (press when camera zooms on Ashley’s face), OR use L2 frame-advance + a 1H long-range Break Art as he passes overhead to cancel it (NEVER use a Crossbow — you need your shield if it lands!).',
      ],
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-11-ngplus-godhands',
    order: 11,
    phaseId: 'ngplus-rood',
    phaseLabel: 'NG+ Rood Inverse · Doors #1, #2 & Godhands',
    zoneBadge: 'Town West → Undercity West → Escapeway (8) → Godhands',
    title: 'NG+ Rood Inverse — Escapeway, Gold Key & Godhands Workshop',
    summary:
      'In NG+ (once you re-earn Iron Key & Silver Key), use the automatic Rood Inverse on Glacialdra Kirk Ruins, Crossroads of Rest, and Bite the Master’s Wounds to clear Escapeway (8 rooms), grab the Gold Key (#13), and unlock Workshop #6: Godhands (ALL 7 materials!).',
    steps: [
      'Prerequisite in NG+: Keys & Sigils reset on NG+, so progress through Cycle 2 until you reclaim Iron Key (Undercity East) and Silver Key (Temple of Kiltia) — you can enter Glacialdra Kirk Ruins early, but Escapeway & Gold Key require both!',
      'Rood Inverse Door #1 (Town Center West — Glacialdra Kirk Ruins W gate): Descend into Undercity West NW wing → Path to the Greengrocer (Lich) → Crossroads of Rest (Lich Lord; Gust Trap by lamppost!).',
      'Rood Inverse Door #2 (Crossroads of Rest E door): Clear Corner of the Wretched (Lich + 2× Dark Skeleton) → Beggars of the Mouthharp (Dullahan) → unlock S Silver Key door to Sewer of Ravenous Rats (100% Map rooms!).',
      'From Crossroads of Rest, take S Iron Key door → Path of the Children → Escapeway — Shelter from the Quake (8 rooms): clear Fear and Loathing (Ifrit + Marid simultaneously → Flame Sphere & Avalanche!) → Blood and the Beast (dodge Poison trap) → Where Body and Soul Part (Unlock → Bellini [S] Double Blade!).',
      'Back at Shelter from the Quake, open E Silver Key door → Movement of Fear → Facing Your Illusions (Diablos trap) → The Darkness Drinks → Where Flood Waters Ran → far side of The Crumbling Market (chest ringed by traps — jump straight onto the Gust Trap in front of chest; traps cannot KO you!) → Gold Key (#13 Bearer of the New World!).',
      'Immediate Gold Key Loot & Godhands: Return to Shelter from the Quake → W Gold Key door to Buried Alive (White Rose Damascus Bec de Corbin [D] + Radial Surge + Meteor!). Then warp to The Crumbling Market → E to Tears from Empty Sockets (S Gold Key door → The Body Fragile Yields) OR Sinner’s Corner → Corner of Prayers (E Gold Key door) → Salvation for the Mother (Poison trap by lamppost) → Bite the Master’s Wounds (2× Death — Magic Ward + Dark/Physical or sprint through!) → Rood Inverse Door #4 (north) → Workshop #6: Godhands!',
    ],
    roomRoute: [
      'Town West → Undercity West NW: Rue Bouquet [Save] (W) → Glacialdra Kirk Ruins [Rood Inverse W gate] → Path to the Greengrocer (S) → Crossroads of Rest [Gust Trap; E Rood Inverse → Corner of the Wretched (S) → Beggars of the Mouthharp (S Silver Key → Sewer of Ravenous Rats); return and go S Iron Key] → Path of the Children (S).',
      'Escapeway (8 rooms): Shelter from the Quake [W Gold Key → Buried Alive Chest #45 once you have Gold Key; S open path first] → Fear and Loathing [MINI-BOSS: Ifrit & Marid] (S) → Blood and the Beast [Poison trap] (W) → Where Body and Soul Part [Chest #44 Unlock].',
      'Gold Key Route: Return to Shelter from the Quake [use Silver Key E] → Movement of Fear (N) → Facing Your Illusions [Diablos trap] (E) → The Darkness Drinks (S) → Undercity West: Where Flood Waters Ran (up S) → The Crumbling Market (NE ledge; jump onto front Gust Trap) [Chest #43 Gold Key!].',
      'Godhands Route (Undercity West SE): From The Crumbling Market (E) → Tears from Empty Sockets [S Gold Key] → The Body Fragile Yields [Lich Lord] (S) → Salvation for the Mother [Lich + Lich Lord; W Gold Key unlocks loop to Corner of Prayers; go E] → Bite the Master’s Wounds [2× Death — cast Magic Ward!] → N Rood Inverse door → Workshop #6: Godhands [ALL 7 Materials + Save Circle & Container!].',
    ],
    chests: [
      { room: 'Undercity West — The Crumbling Market (Far Ledge)', lock: 'Unlocked', contents: 'Agales’ Chain, Elixir of Queens, Valens, Gold Key (Title #13 Bearer of the New World!).' },
      { room: 'Escapeway — Where Body and Soul Part', lock: 'Unlock Spell', contents: 'Bellini (Double Blade [S] + Runkasyle [2]), Vera Bulb ×5, Elixir of Mages.' },
      { room: 'Escapeway — Buried Alive (Gold Key)', lock: 'Unlocked', contents: 'White Rose (Bec de Corbin [D] + Grimoire Grip [2]), Grimoire Radius (Radial Surge), Grimoire Meteore (Meteor).' },
    ],
    pickups: [
      { id: 'pk-11-gold-key', name: 'Gold Key (Title #13 Bearer of the New World) & White Rose [D]', location: 'Undercity West Crumbling Market & Escapeway Buried Alive', category: 'key' },
      { id: 'pk-11-godhands', name: 'Workshop #6: Godhands (ALL 7 Materials!)', location: 'Undercity West — Bite the Master’s Wounds (NG+)', category: 'workshop' },
    ],
    bosses: [
      {
        name: 'Ifrit & Marid (Simultaneous)',
        zoneAndClass: 'Escapeway — Fear and Loathing · Phantom · 500 HP / 180 MP each',
        threats: 'Dual Lv. 3 Fire & Water AoE spells (Flame Sphere Lv. 3 + Avalanche Lv. 3).',
        strategy: [
          'Cast Enlighten and nuke Ifrit with Avalanche Lv. 2 (44 MP) and Marid with Flame Sphere Lv. 2 (44 MP) — 88 MP clears both immediately (or slot Gain Magic / pop Mana Root between casts).',
          'Guaranteed Grimoire Flamme + Grimoire Avalanche!',
        ],
      },
    ],
    storyModeEssential: false,
  },
  {
    id: 'wt-12-ngplus-snowfly-golem',
    order: 12,
    phaseId: 'ngplus-rood',
    phaseLabel: 'NG+ Rood Inverse · Door #3 & Gold Key Zones',
    zoneBadge: 'Snowfly East (3) · Forgotten Pathway (5) · Quarry & Map Sweep',
    title: 'NG+ — Damascus Crab (Platinum Key), Damascus Golem (Steel Key) & 100% Connectors',
    summary:
      'Open Rood Inverse Door #3 (City Walls East) for Snowfly Forest East (Damascus Crab → Platinum Key!), clear Forgotten Pathway (Damascus Golem → Steel Key!), loot Limestone Quarry’s Gold Key chest (Curse!), and walk all treasureless map connectors.',
    steps: [
      'Rood Inverse Door #3 (City Walls East — Train and Grow Strong, 7 rooms south of Sinner’s Corner): Enter Snowfly Forest East (3 rooms, Paling hides map) → Steady the Boar-Spears (S) → The Boar’s Revenge (S) → Nature’s Womb: defeat Damascus Crab (Beast, 500 HP — Blunt + Fire!) for Platinum Key, Djinn Amber & Title #06, and open the Knight Shield [H|2] chest!',
      'Limestone Quarry Gold Key Chest: Teleport to The Auction Block → E to The Timely Dew of Sleep → E Gold Key door → Companions in Arms (Fire Elemental + Unlock chest → Death Sentence Damascus Executioner [D], Casserole Shield [D|2], Beowulf/Orlandu/Ogmius Gems & Grimoire Fleau / Curse!).',
      'Forgotten Pathway (5 rooms): Go to The Keep — The Soldier’s Bedding → N Gold Key door → Stair to the Sinners → Slaughter of the Innocent: defeat Damascus Golem (Evil, 560 HP — Blunt + Air + Curse!) for Title #05!',
      'Continue N to The Oracle Sins No More (Curse Panel trap at junction!) → W to The Fallen Knight (Kadesh Ring, Orlandu Gem & Steel Key!) → E to Awaiting Retribution (Diadra’s Earring & Ogmius Gem).',
      '100% Map Treasureless Connectors Audit: Confirm you walked (a) Undercity West — Corner of Prayers (N stairs) → Hope Obstructed → Abandoned Mines B2 Work, Then Die → one-way into Bandits’ Hollow; (b) Undercity West — The Sunless Way (E) → Hall of Poverty → The Washing-Woman’s Way (Silver Key) → Nameless Dark Oblivion → Sinner’s Corner; and (c) Limestone Quarry West Loop (Atone for Eternity through The Rotten Core) + 4-room Auction Block Silver Key wing!',
    ],
    roomRoute: [
      'Snowfly Forest East (3 rooms): City Walls East — Train and Grow Strong [S Rood Inverse door] → Steady the Boar-Spears (S) → The Boar’s Revenge (S) → Nature’s Womb [MINI-BOSS: Damascus Crab → Platinum Key; Chest #46; exit S warps to N end of Boar’s Revenge for quick exit].',
      'Limestone Quarry Gold Key Wing: Warp to The Auction Block (E) → The Timely Dew of Sleep [E Gold Key door] → Companions in Arms [Fire Elemental; Chest #34 Unlock → Curse].',
      'Forgotten Pathway (5 rooms): The Keep — The Soldier’s Bedding [N Gold Key door] → Stair to the Sinners (N) → Slaughter of the Innocent [MINI-BOSS: Damascus Golem → Title #05] (N) → The Oracle Sins No More [beware Curse Panel trap at junction] → W: The Fallen Knight [Chest #47 Steel Key] → E: Awaiting Retribution [Chest #48].',
      'Treasureless 100% Map Connectors: Undercity West — Corner of Prayers (N) → Hope Obstructed (N) → Mines B2 Work, Then Die (N one-way to Bandits’ Hollow); AND Undercity West — The Sunless Way (E) → Hall of Poverty (S) → The Washing-Woman’s Way [Silver Key] → Nameless Dark Oblivion → Sinner’s Corner.',
    ],
    chests: [
      { room: 'Snowfly Forest East — Nature’s Womb', lock: 'Unlocked', contents: 'Knight Shield [H|2], Djinn Amber Gem, Acolyte’s Nostrum ×3.' },
      { room: 'Forgotten Pathway — The Fallen Knight', lock: 'Unlocked', contents: 'Kadesh Ring, Orlandu Gem, Elixir of Queens, Steel Key.' },
      { room: 'Forgotten Pathway — Awaiting Retribution', lock: 'Unlocked', contents: 'Diadra’s Earring, Ogmius Gem, Elixir of Queens.' },
    ],
    pickups: [
      { id: 'pk-12-platinum-steel', name: 'Platinum Key (Snowfly East), Steel Key (Forgotten Pathway) & Curse', location: 'Nature’s Womb, The Fallen Knight & Quarry Companions in Arms', category: 'key' },
    ],
    bosses: [
      {
        name: 'Damascus Crab',
        zoneAndClass: 'Snowfly Forest East — Nature’s Womb · Beast · 500 HP / 0 MP',
        threats: 'Aqua Bubble, Tidal Rush; does NOT drop Damascus weapons.',
        strategy: [
          'Slot 2× Ifrit Carnelian + Braveheart on Blunt weapon, cast Spark Fusion + Herakles, and chain Body for a rapid kill.',
          'Drops Platinum Key, Djinn Amber Gem & Title #06 (Hunter of the Snowplains).',
        ],
      },
      {
        name: 'Damascus Golem',
        zoneAndClass: 'Forgotten Pathway — Slaughter of the Innocent · Evil · 560 HP / 0 MP',
        threats: 'Granite Punch; does NOT drop Damascus weapons.',
        strategy: [
          'Slot 2× Djinn Amber + Braveheart on Blunt weapon, cast Luft Fusion + Herakles on Ashley and Curse on Golem, and chain Body.',
          'Drops Cure Tonic ×3 & Title #05 (Destroyer of Gaeus).',
        ],
      },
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
      '100% MAP TRAP IN IRON MAIDEN B2: A Paling disables the map until B3, and taking the "quick route" from The Strappado skips 7–9 rooms! Do NOT rotate the camera (keep South at top of screen) and follow the verified 100% loop from The Strappado: W → W → S → E → N → N → W → S → W!',
    summary:
      'Use Steel Key (Hanging) & Platinum Key (Impalement) in Iron Maiden B1 to one-shot Wyvern Queen (15 INT!), clear all 4 B2 bosses, loot BOTH B2 Hagane Hoplite chests off The Spider (Lead Sprinkler & Squassation), and walk the complete 22-room warping loop.',
    steps: [
      'Iron Maiden B1 Deep: Reach Cleansing the Soul → N to The Garotte → W to Hanging → use Steel Key on S door → drop through Impalement (ignore blocks) → use Platinum Key on bottom S door → Knotting: one-shot Wyvern Queen (15 INT!) with Explosion Lv. 4 (or any high-level AoE Warlock spell) for Anemone Sigil!',
      'Iron Maiden B2 Orientation & HP Rule: Keep HP >= 150 on your first map sweep (entering 9 B2 rooms at <=149 HP spawns Dark/Last Crusaders — saved for Stop 14!) and do NOT rotate the camera (keep South at top!). Keep Magic Ward up around Shriekers (they cast Banish!).',
      'B2 Straight Spine (Rooms 1–10): Head straight S from The Eunics’ Lot through Ordeal by Fire (Dark Dragon → Verbena Sigil), The Oven at Neisse, Pressing (Ravana → Schirra Sigil + #07), The Mind Burns (Freeze & Gust traps!), The Rack, The Saw (Dragon Zombie → Marigold Sigil + #08), The Cold’s Bridle (Curse, Death Vapor & Poison traps!), The Shin-Vice (Death + Ogre Zombie → Azalea Sigil + #09), to The Spider.',
      'B2 Hoplite Chest Detours off The Spider (BEFORE heading S!): Go E to Lead Sprinkler (Paralysis Panel right in front of chest — cure with Restoration! → Hoplite Helm [H]) and W to Squassation (Poison + Terra Thrust traps! → Hoplite Shield [H]!).',
      'Full 22-Room Warping Loop from The Strappado (do NOT take South from Dragging or Tormentum Insomniae — both warp you back to The Rack!): From The Spider go S → The Strappado → W (Thumbscrews) → W (Pendulum, Curse trap) → S (Dragging, Curse trap) → E (Strangulation) → N (Tablillas) → N (Ordeal by Water) → W (Tongue Slicer, Curse trap) → S (Brank) → W (Tormentum Insomniae) → N to Iron Maiden B3!',
    ],
    roomRoute: [
      'Iron Maiden B1 Deep: Cleansing the Soul (N) → The Garotte (W) → Hanging [Steel Key S] → Impalement [drop down; Platinum Key S] → Knotting [MINI-BOSS: Wyvern Queen → Anemone Sigil] (S to B2).',
      'Iron Maiden B2 Spine (Rooms 1–12): 1. The Eunics’ Lot (S) → 2. Ordeal by Fire [Dark Dragon → Verbena] (S) → 3. The Oven at Neisse (S) → 4. Pressing [Ravana → Schirra] (S) → 5. The Mind Burns [Freeze/Gust traps] (S) → 6. The Rack (S) → 7. The Saw [Dragon Zombie → Marigold] (S) → 8. The Cold’s Bridle [Curse/Death Vapor/Poison traps] (S) → 9. The Shin-Vice [Death + Ogre Zombie → Azalea] (S) → 10. The Spider → E: 11. Lead Sprinkler [Paralysis trap, Chest #49 Hoplite Helm [H]] → back W → W: 12. Squassation [Poison/Terra Thrust traps, Chest #50 Hoplite Shield [H]] → back E → S.',
      'Iron Maiden B2 100% Warping Loop (Rooms 13–22, NEVER rotate camera!): 13. The Strappado (W) → 14. Thumbscrews [enter E, exit W] → 15. Pendulum [enter E, Curse trap, exit S] → 16. Dragging [enter N, Curse trap — avoid S!, exit E] → 17. Strangulation [enter W, exit N] → 18. Tablillas [enter S, exit N] → 19. Ordeal by Water [enter S, exit W] → 20. Tongue Slicer [enter E, Curse trap, exit S] → 21. Brank [enter N, exit W] → 22. Tormentum Insomniae [enter E — avoid S!, exit N to B3 The Iron Maiden!].',
      'Quick B2 Route (Repeat Runs Only — skips 6 rooms!): The Strappado (S) → Tongue Slicer (S) → Brank (W) → Tormentum Insomniae (N to B3).',
    ],
    chests: [
      { room: 'Iron Maiden B2 — Lead Sprinkler (East off The Spider)', lock: 'Unlocked', contents: 'Hoplite Helm [H], Mana Potion ×3. (Paralysis Panel directly in front of chest!)' },
      { room: 'Iron Maiden B2 — Squassation (West off The Spider)', lock: 'Unlocked', contents: 'Hoplite Shield [H], Cure Potion ×3. (Poison Panel & Terra Thrust traps!)' },
    ],
    pickups: [
      { id: 'pk-13-b2-sigils', name: 'Anemone, Verbena, Schirra, Marigold & Azalea Sigils + B2 Hoplite Helm/Shield [H]', location: 'Iron Maiden B1 Deep & B2', category: 'sigil' },
    ],
    bosses: [
      {
        name: 'Wyvern Queen (15 INT Quirk!)',
        zoneAndClass: 'Iron Maiden B1 — Knotting · Dragon · 700 HP / 0 MP · 15 INT!',
        threats: 'Fire Breath; strong Affinity defenses, high AGL — ruined by 15 INT (likely dev typo for 150)!',
        strategy: [
          'Equip Staff + Hellraiser + Polaris/Physical gems, cast Enlighten, and cast Explosion Lv. 4 (Physical AoE) for an effortless 1-shot kill!',
          'Drops Anemone Sigil + Elixir of Sages.',
        ],
      },
      {
        name: 'Dark Dragon & Dragon Zombie',
        zoneAndClass: 'B2 Ordeal by Fire (Dragon, 850 HP) & The Saw (Undead, 500 HP)',
        threats: 'Poison Breath / Rot Breath, Tail Attack (Dragon Zombie’s Tail Attack is untitled Normal attack; immune to Curse!).',
        strategy: [
          'Identical setup for both: Piercing + Light weapon (Soul Kiss or Rhomphaia w/ Angel Pearls), Prostasia + Herakles (+ Curse on Dark Dragon only), hug underneath Head and chain! Drops Verbena & Marigold Sigils + Title #08.',
        ],
      },
      {
        name: 'Ravana',
        zoneAndClass: 'B2 Pressing · Human · 750 HP / 750 MP',
        threats: 'Caesar’s Thrust, Heaven’s Tear, Tyrant’s Mace, Raven Eye, Leadbones, Surging Balm.',
        strategy: [
          'Same 6-limb weakness table as Kali: R.Arm [Axe] Earth (Edged/Piercing) · R.Arm [Sword] Water (Blunt/Piercing) · L.Arm [Mace] Air (Blunt/Edged) · L.Arm [Spear] Fire (Edged/Piercing) · Head Light · Legs Water/Dark.',
          'Match your highest-STR weapon + matching affinity gems (e.g. Blunt + 2× Marid Aquamarine vs Sword Arm, or Edged + 2× Djinn Amber vs Mace Arm), cast Prostasia + Herakles + Leadbones, and melt that limb! Drops Schirra Sigil + Title #07.',
        ],
      },
      {
        name: 'Death & Ogre Zombie',
        zoneAndClass: 'B2 The Shin-Vice · Evil (350 HP / 500 MP) & Undead (620 HP / 120 MP)',
        threats: 'Death is IMMUNE to magic, teleports, and casts Acid Flow, Fire Storm, Gravity & Thunderbolt!',
        strategy: [
          'Keep Magic Ward active at ALL times (neutralizes Death completely!).',
          'In B2, drop Ogre Zombie first: Piercing Fire (2× Ifrit Carnelian + Spark Fusion + Herakles) to Body (32 CEV — limbs have 192–255 CEV!).',
          'Then switch to Dark/Physical (Morlock Jets — Death is weak to Dark [32], strong to Light [100]!) and chain Death’s Body (tiny 8 CEV!). Drops Azalea Sigil + Title #09.',
        ],
      },
    ],
    storyModeEssential: false,
  },
  {
    id: 'wt-14-holy-win-farm',
    order: 14,
    phaseId: 'iron-maiden',
    phaseLabel: 'NG+ Iron Maiden B2 · <=149 HP Spawns',
    zoneBadge: 'All 9 Low-HP Iron Maiden B2 Crusader Rooms (<=149 HP)',
    title: 'Low-HP Farming (<=149 HP) — Holy Win (3/255), Arturos Gem & All 8 Rhomphaia Rooms',
    summary:
      'Enter ANY of the 9 specific Iron Maiden B2 rooms with 149 HP or less (<150 HP) to replace normal spawns with Dark Crusaders (8 rooms → Rhomphaias & Spiral Hilts) and the Last Crusader in Tormentum Insomniae (Excalibur = Damascus Holy Win + Arturos Gem at 3/255!).',
    steps: [
      'Low-HP Setup (<=149 HP): Enter B2 from The Keep via Iron Maiden B3 (Judgement → The Iron Maiden → Tormentum Insomniae) once the B3 boss is cleared so you have a fast 1-door reset right next to Save Circle access! Drop HP to <=149 via Break Arts / Crimson Pain (keep weapon drawn in Battle Mode when walking so HP does not regenerate above 149!).',
      'Excalibur — Damascus Holy Win + Arturos Gem (Tormentum Insomniae, 3/255 ~1.18%): Last Crusader (400 HP) carries Excalibur (Holy Win [D], 35 base STR + Spiral Hilt [3] + Arturos Gem [+8 STR/+15 INT/+8 AGI/+30 ALL 6 Classes & 7 Affinities] + Berial Blackpearl [Dark +30]). Cycle the N door to B3 The Iron Maiden for instant resets!',
      'Damascus Rhomphaia Rooms (<=149 HP): Farm Dark Crusader (540 HP) in The Mind Burns ("Pinaka": Rhomphaia [D] + Power Palm [3] + Galerian + Titan Malachite, 10/255) or The Spider ("Ascalon": Rhomphaia [D] + Murderer’s Hilt [2] + Gervin + Dao Moonstone, 8/255).',
      'Spiral Hilt [3] Rhomphaia Rooms (<=149 HP): Tablillas ("Isolde": Rhomphaia [H] + Spiral Hilt [3] + Tertia + Marid Aquamarine, 5/255) and Brank ("Dainslaif": Rhomphaia [S] + Spiral Hilt [3] + Lancer + Seraphim Diamond, 5/255) sit immediately west and east of Tormentum Insomniae!',
      'Remaining 4 Low-HP B2 Dark Crusader Rooms (<=149 HP): The Eunics’ Lot ("Brionac" [H] + Power Palm, 13/255), The Oven at Neisse ("Mjolnir" [S] + Power Palm, 13/255), The Rack ("Sarnga" [H] + Murderer’s Hilt, 10/255), and The Cold’s Bridle ("Izanagi" [S] + Murderer’s Hilt, 8/255).',
      'Fast Crusader Kill Setup: Keep HP <=149 only until you enter the room (heal inside if desired, or nuke fast with Prostasia + Herakles + Degenerate/Curse + Piercing/Physical weapon to Legs [32 CEV] on Dark Crusaders or Arms on Last Crusader; end early chains with Dulling Impact to silence Prostasia/Invigorate!).',
    ],
    roomRoute: [
      '1. The Eunics’ Lot (<=149 HP): Dark Crusader → "Brionac" (Rhomphaia [H] + Power Palm [3] + Polaris + Sigguld, 13/255).',
      '2. The Oven at Neisse (<=149 HP): Dark Crusader → "Mjolnir" (Rhomphaia [S] + Power Palm [3] + Basivalen + Altema, 13/255).',
      '3. The Mind Burns (<=149 HP): Dark Crusader → "Pinaka" (Rhomphaia [D] + Power Palm [3] + Galerian + Titan Malachite, 10/255 — highest Damascus Rhomphaia odds!).',
      '4. The Rack (<=149 HP): Dark Crusader → "Sarnga" (Rhomphaia [H] + Murderer’s Hilt [2] + Vedivier + Djinn Amber, 10/255).',
      '5. The Cold’s Bridle (<=149 HP): Dark Crusader → "Izanagi" (Rhomphaia [S] + Murderer’s Hilt [2] + Berion + Ifrit Carnelian, 8/255).',
      '6. The Spider (<=149 HP): Dark Crusader → "Ascalon" (Rhomphaia [D] + Murderer’s Hilt [2] + Gervin + Dao Moonstone, 8/255).',
      '7. Tablillas (<=149 HP): Dark Crusader → "Isolde" (Rhomphaia [H] + Spiral Hilt [3] + Tertia + Marid Aquamarine, 5/255).',
      '8. Brank (<=149 HP): Dark Crusader → "Dainslaif" (Rhomphaia [S] + Spiral Hilt [3] + Lancer + Seraphim Diamond, 5/255).',
      '9. Tormentum Insomniae (<=149 HP): Last Crusader → "Excalibur" (Holy Win [D] + Spiral Hilt [3] + Arturos Gem + Berial Blackpearl, 3/255 — cycle N door to B3 The Iron Maiden!).',
    ],
    pickups: [
      { id: 'pk-14-holy-win', name: 'Excalibur (Damascus Holy Win + Spiral Hilt [3] + Arturos Gem, 3/255)', location: 'Iron Maiden B2 — Tormentum Insomniae (<=149 HP)', category: 'gear' },
      { id: 'pk-14-rhomphaia', name: 'All 8 Dark Crusader Rhomphaias (Pinaka 10/255 · Ascalon 8/255 · Isolde/Dainslaif Spiral Hilt 5/255)', location: 'Iron Maiden B2 (8 Rooms, <=149 HP)', category: 'gear' },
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
      'Defeat the 999-HP B3 Superboss for the Tigertail Sigil and Title #10, then open the final 2 Hagane Hoplite chests in Saint Elmo’s Belt & Dunking the Witch (popping Title #03 Treasure Hunter if all 50 prior chests were opened!) before exiting directly back to The Keep.',
    steps: [
      'Defeat [[SPOILER:the B3 Superboss|Asura]] (Human, 999 HP / 999 MP) in The Iron Maiden: equip Staff + Hellraiser + 2× Marid Aquamarine, cast Enlighten + Frost Fusion + Leadbones, and blast Avalanche Lv. 2 or Lv. 4 (Water hits BOTH Sword Arm & Legs for weakness!), refilling MP with Mana items.',
      'AI Loop Trick (Beamup & ZNicholson): [[SPOILER:The B3 Superboss|Asura]] prioritizes Surging Balm above offensive nukes — hitting her with Leadbones or attack spells cancels Surging Balm and traps her in a recast loop! Wounding her Legs also cuts her movement by 50%.',
      'Claim Tigertail Sigil (unlocks the final 8th Keep Time Trial!) & Title #10, go N to Judgement, and sweep BOTH side rooms (each guarded by a Lich Lord — keep Magic Ward up!) BEFORE taking the N exit back to The Keep — The Soldier’s Bedding.',
      'Hoplite Material Fact-Check: Iron Maiden B3 chests (Saint Elmo’s Belt & Dunking the Witch) hold HAGANE [H] Hoplite Leggings, Armor & Gloves — and Hoplite Helm [H] / Hoplite Shield [H] are back in B2 (Lead Sprinkler & Squassation), NOT B3! Full Leather Hoplite Armor + Wood Hoplite Shield beats Damascus Dread by +25 INT for Magic Defense, but remember: Leather Hoplite Armor must be forged via Leather slot rules, and Wood Hoplite Shield must be forged purely up from Wood + Wood shields (Wood + Hagane = Hagane!).',
    ],
    roomRoute: [
      '1. The Iron Maiden [BOSS: [[SPOILER:B3 Superboss|Asura]] → Tigertail Sigil + Title #10] (N) → 2. Judgement → W: 3. Saint Elmo’s Belt [Lich Lord; Chest #51] → back E → E: 4. Dunking the Witch [Lich Lord; Chest #52 — Treasure Hunter Title #03!] → back W → Judgement (N exits directly to The Keep — The Soldier’s Bedding!).',
    ],
    chests: [
      { room: 'Iron Maiden B3 — Saint Elmo’s Belt', lock: 'Unlocked', contents: 'Hoplite Leggings [H], Hoplite Glove [H], Elixir of Kings, Elixir of Queens.' },
      { room: 'Iron Maiden B3 — Dunking the Witch', lock: 'Unlocked', contents: 'Hoplite Armor [H], Hoplite Glove [H], Elixir of Kings, Elixir of Queens. (52nd/Final Chest for Title #03 Treasure Hunter!)' },
    ],
    pickups: [
      { id: 'pk-15-tigertail', name: 'Tigertail Sigil, Title #10 & B3 Hagane Hoplite Chests (#51–#52)', location: 'Iron Maiden B3 — The Iron Maiden, St. Elmo’s Belt & Dunking the Witch', category: 'sigil' },
    ],
    boss: {
      name: '[[SPOILER:Iron Maiden B3 Superboss|Asura]] (999 HP / 999 MP)',
      zoneAndClass: 'Iron Maiden B3 — The Iron Maiden · Class: Human · 220 STR / 200 INT',
      threats: 'Apocalypse, Judgment (Light AoE — keep Magic Ward up!), Curse, Surging Balm; 50% Chain Evade (128) on EVERY limb.',
      strategy: [
        '6-Limb Weaknesses: R.Arm [Axe] Earth (Edged/Piercing) · R.Arm [Sword] Water (Blunt/Piercing) · L.Arm [Mace] Air (Blunt/Edged) · L.Arm [Spear] Fire (Edged/Piercing) · Head Light · Legs Water/Dark.',
        'Cast Enlighten + Frost Fusion + Leadbones (Leadbones cancels Surging Balm and traps her AI into recasting it!) and spam Avalanche Lv. 2 (44 MP, high accuracy) or Lv. 4 (60 MP, higher damage) to hit both Water-weak Sword Arm & Legs.',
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
      'Clear all 8 Keep Time Attack doors (<30.00s for Excellent!!), master the Azalea Death-bait & Tigertail MP-threshold Avalanche tactics to farm Marlene’s Ring (8/255), verify 359/361 rooms + 52/52 chests at L4 Atrium, and beat the Cathedral Roof for 100%!',
    steps: [
      'A Storm of Arrows (North / South): Kalmia → Minotaur (278 HP; Edged Fire to Head; drops Iron Hand of Light [I] at 13/255) · Columbine → Dragon (480 HP; Piercing elemental to Head).',
      'Urge the Boy On (North / South): Anemone → Earth Dragon (510 HP; Piercing Air to Head) · Verbena → Snow Dragon (720 HP; Edged Fire to Head).',
      'A Taste of the Spoils (North / South): Schirra → Damascus Golem (560 HP; Blunt Air to Body) · Marigold → Damascus Crab (500 HP; Blunt Fire to Body).',
      'Wiping Blood from Blades — Azalea (Buffed Death & Ogre Zombie): Both carry accessories boosting stats! Reverse B2 order — slot Morlock Jets on your strongest weapon, cast Prostasia + Herakles + Magic Ward, feint briefly toward Ogre Zombie then retreat to spawn so Death warps right beside you, chain Death’s Body (CEV 8!) first, then drop Ogre Zombie! Drops: Morgan’s Nails (8/255), Bishop’s Crosier [D] (13/255), Nimje Coif (8/255), Bastard Sword [D] + Spiral Hilt [3] (13/255)!',
      'Wiping Blood from Blades — Tigertail (Buffed [[SPOILER:B3 Superboss|Asura]], hardest fight in Vagrant Story — wears Marlene’s Ring [+20 STR, +25 all Classes/Affinities → 407 physical DEF!]): Equip Staff + Marid Aquamarines, cast Enlighten + Frost Fusion (22 MP) → pop a Mana Root to full MP → if Max MP >= 88, cast Avalanche Lv. 2 (44 MP) TWICE; if < 88 MP, cast Avalanche Lv. 4 (60 MP) + Mana Bulb/Tonic/Potion! Alternative if INT is low: Aqua Blast, Lightning Bolt, or Lv. 3 Double Fang (Dagger) / Swallow Slash (Great Sword) Break Arts. Drops Marlene’s Ring at 8/255!',
      '100% Cycle & Grand Master Breaker Finale: Verify 52/52 chests & 99% Map (359/361) at Great Cathedral L4 The Atrium, consume EVERY Elixir/Wine/Grimoire, and clear Dome + Paling to hit 361/361 (100% Map → Title #04)! For Rank 16 GMB (100,000,000 Score + ALL 16 of Titles #01–#16), streak-kill the Dragon Dummy (The Boy’s Training Room) or Keep Time Trial Dragons with one Great Sword/Great Axe/Heavy Mace (no magic/items/swaps/hits!).',
    ],
    roomRoute: [
      'The Keep West → East: A Storm of Arrows [N Kalmia: Minotaur · S Columbine: Dragon] → Urge the Boy On [N Anemone: Earth Dragon · S Verbena: Snow Dragon] → A Taste of the Spoils [N Schirra: Damascus Golem · S Marigold: Damascus Crab] → Wiping Blood from Blades [N Azalea: Buffed Death & Ogre Zombie · S Tigertail: Buffed [[SPOILER:B3 Superboss|Asura]]] → Save at The Warrior’s Rest → Teleport to Great Cathedral L4 The Atrium → Dome & Paling!',
    ],
    pickups: [
      { id: 'pk-16-marlene-ring', name: 'Marlene’s Ring (8/255), Morgan’s Nails, Nimje Coif & All 8 Keep Time Trials (<30.00s)', location: 'The Keep — Wiping Blood from Blades', category: 'boss' },
    ],
    bosses: [
      {
        name: 'Time Trial: Buffed Death & Ogre Zombie (Azalea Sigil)',
        zoneAndClass: 'The Keep — Wiping Blood from Blades (N) · Evil (350 HP) & Undead (620 HP)',
        threats: 'Equipped accessories raise DEF/Affinities; Death casts Acid Flow, Fire Storm, Gravity & Thunderbolt.',
        strategy: [
          'Equip Morlock Jets on strongest weapon, cast Prostasia + Herakles + Magic Ward.',
          'Bait Death First: jog briefly toward Ogre Zombie, then immediately reverse back to spawn — Death teleports into range right beside you! Chain Death’s Body (CEV 8), then finish Ogre Zombie’s Body (Piercing/Fire).',
        ],
      },
      {
        name: 'Time Trial: Buffed [[SPOILER:B3 Superboss|Asura]] (Tigertail Sigil)',
        zoneAndClass: 'The Keep — Wiping Blood from Blades (S) · Human · 999 HP / 999 MP · Wears Marlene’s Ring!',
        threats: '407 physical DEF + 50% CEV everywhere; Avalanche/Judgment/Apocalypse nukes; hard 30s Excellent!! timer.',
        strategy: [
          'Warlock Magic bypasses Marlene’s Ring’s +25 Class bonus and Type DEF! Slot Marid Aquamarines on Staff, cast Enlighten + Frost Fusion (22 MP), and use Mana Root to refill MP.',
          'MP-Threshold Rule: if Max MP >= 88, fire Avalanche Lv. 2 (44 MP) TWICE; if < 88 MP, fire Avalanche Lv. 4 (60 MP) + Mana items. Keep Leadbones/spells canceling Surging Balm!',
          'Low-INT Fallback: single-target Aqua Blast / Lightning Bolt (Fusion-boosted Blunt), or Lv. 3 Break Arts Double Fang (Dagger) / Swallow Slash (Great Sword) — avoid untargetable Lv. 2/4 Break Arts (forced onto Light-weak Head).',
        ],
      },
    ],
    storyModeEssential: false,
  },
];

export const TRICKY_MAP_ROOMS: TrickyRoomEntry[] = [
  { id: 'rm-01-maiden-b2', zone: 'Iron Maiden B2 (22 rooms)', roomOrCondition: 'Full Loop from The Strappado: W → W → S → E → N → N → W → S → W (plus Lead Sprinkler & Squassation off The Spider)', whyMissed: 'Map disabled until B3; quick route skips 6–9 warping rooms (Thumbscrews through Ordeal by Water) and side Hoplite chests!' },
  { id: 'rm-02-gallows', zone: 'Wine Cellar (18 rooms)', roomOrCondition: 'The Gallows & Room of Rotten Grapes (Stock Sigil revisit)', whyMissed: 'Holds BOTH Chest #1 (initial) and Chest #2 (Minotaur Zombie revisit, Chest Key) out of 52 total chests!' },
  { id: 'rm-03-quarry', zone: 'Limestone Quarry (31 rooms)', roomOrCondition: 'Excavated Hollow, West Loop (Atone for Eternity–Rotten Core) & Auction Block 4-room Silver Key wing', whyMissed: 'Excavated Hollow sits physically hidden underneath another room on the 3D map, and many players only take the East fork from The Ore Road.' },
  { id: 'rm-04-cathedral', zone: 'Great Cathedral (34 rooms)', roomOrCondition: 'Convent Room (L2), Where Darkness Spreads (L1 Cloudstone), Flayed Confessional, Monk’s Leap', whyMissed: 'Where Darkness Spreads is reachable ONLY by riding the Cloudstone down from L2 An Arrow into Darkness; Convent Room requires Iron Crab’s lift in Into Holy Battle.' },
  { id: 'rm-05-mines-b2', zone: 'Abandoned Mines B2 (29 rooms) & Undercity West (28)', roomOrCondition: 'Corner of Prayers → Hope Obstructed → Work, Then Die → Bandits’ Hollow (+ Washing-Woman’s Way Silver Key loop)', whyMissed: 'Contains zero treasure chests, making both connectors invisible to chest-only sweeps.' },
  { id: 'rm-06-catacombs-snowfly', zone: 'Catacombs (18), Sanctum (13) & Snowfly (26)', roomOrCondition: 'Elevated crate door (Rodent-Ridden Chamber), Alchemists’ Lab, Snowfly dead-end clearings', whyMissed: 'Non-Euclidean forest exits (Traces of the Beast, Woodcutter’s Run, Hollow Hills, Silent Hedges) & elevated crate ledges hide several countable rooms.' },
  { id: 'rm-07-roof-99', zone: 'Great Cathedral Roof (2 rooms)', roomOrCondition: 'Dome & Paling (Rooms #360 & #361)', whyMissed: 'Max display at L4 The Atrium save point is 99% (359/361); 100% triggers only upon finishing the Roof!' },
];
