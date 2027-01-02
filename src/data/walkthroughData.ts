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
      '2 SEPARATE CHESTS IN THE GALLOWS: Open the Pelta Shield chest here on your first visit. Later in the game, once you have a special sigil and key to return to this room, a second chest appears here too — both count toward the 52-chest Treasure Hunter title!',
    newMechanics: [
      {
        name: 'Body-Part Targeting',
        explanation:
          'When you press Attack, time pauses and a wireframe dome shows your weapon’s reach. Aim at individual body parts — heads, arms, legs, and bodies each have their own defense and Evasion (how easily they dodge hits and follow-up Chains).',
      },
      {
        name: 'RISK (0–100)',
        explanation:
          'Attacking and stringing Chains raises your RISK meter. Higher RISK lowers your accuracy and makes you take more damage, though it also boosts critical hits and healing — sheathe your weapon out of battle (Normal Mode) or use Vera items to bring RISK back down.',
      },
      {
        name: 'Chain & Defense Abilities (after Minotaur)',
        explanation:
          'Beating the Minotaur unlocks timed button skills — starting with Heavy Shot, Gain Life, Ward, and Impact Guard. Chain Abilities let you tap right as your hit connects to string extra strikes together, while Defense Abilities let you tap right as an enemy hits you to cut or block incoming damage.',
      },
      {
        name: 'Material & Gem Slot Codes Used in Chests',
        explanation:
          'Throughout this walkthrough, bracket codes show material and gem slots: [W] Wood, [L] Leather, [B] Bronze, [I] Iron, [H] Hagane, [S] Silver, [D] Damascus, and [0]–[3] = number of Gem Slots (for example, [H|2] means Hagane with 2 Gem Slots).',
      },
    ],
    summary:
      'Clear the opening Manor tutorial (it does not count toward Leá Monde’s 361 map rooms), open all 5 initial Wine Cellar chests, learn your first two Battle Abilities on the Blackmarket Training Dummy, and defeat Minotaur and Dullahan.',
    steps: [
      'Finish the opening tutorial in Duke Bardorba’s Manor (fighting the Crimson Blades in the courtyard and the Wyvern in the chapel) to enter Leá Monde. Hold onto your Fandango sword for the early rooms.',
      'On your way to The Gallows, stop to open the chests in Worker’s Breakroom (Tovarisch axe and a Save Circle), The Reckoning Room (Seventh Heaven crossbow), and Blackmarket of Wines (Cure Potion and a Save Circle).',
      'Clear the 2-second timed lever puzzle in The Rich Drown in Wine: smash one crate, place the top crate beside the northeast ledge, climb up, pull the lever, drop down immediately, and sprint through the north door.',
      'Defeat the Minotaur in The Gallows by rushing close with Fandango and hitting its Head — two head hits disable Giga Rush. You earn the Chamomile Sigil, Grimoire Guerir (Heal), and Grimoire Debile (Degenerate); grab the Pelta Shield chest before leaving.',
      'Dummy Chain Trick: After the Minotaur unlocks Battle Abilities, return south to Blackmarket of Wines and practice chaining hits on the Human Training Dummy until your Battle Abilities menu reaches the unlock mark. Step south to Room of Rotten Grapes to defeat a Bat (unlocks ability #1), then repeat once more for ability #2.',
      'Backtrack to Smokebarrel Stair and open the north door with the Chamomile Sigil. Defeat Mandel in Room of Cheap Red Wine for his Bronze Rapier, equip it to build up its Phantom Points (PP) on the undead in the next room so it hits harder, and then defeat Dullahan in The Hero’s Winehall.',
    ],
    roomRoute: [
      'Entrance to Darkness (N) → Worker’s Breakroom [Save, Chest #1] (N) → Hall of Struggle [Heal Trap on E wall; stack 2 crates] (N) → Smokebarrel Stair [N door needs Chamomile Sigil; go S].',
      'Wine Guild Hall [Save & Container; defeat Goodwin & Sackheim; ride Cloudstone to SE exit] → Wine Magnate’s Chambers [jump Gust Trap 2 tiles before NE door] → Fine Vintage Vault [sheathe weapon to climb 3-crate stack, jump middle ridge, defeat Arbalist] (N).',
      'Chamber of Fear [quake reshapes room] → detour W to The Reckoning Room [Chest #2] → back E to Chamber of Fear (N) → A Laborer’s Thirst [crate onto tower base] (N) → The Rich Drown in Wine [2-second lever] (N) → Room of Rotten Grapes [crate onto platform] (N).',
      'Blackmarket of Wines [Save, Chest #3; Human Training Dummy appears after Minotaur] (N) → The Gallows [BOSS: Minotaur → Chamomile Sigil + Heal + Degenerate; Chest #4].',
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
        solution: 'Defeat the Bats, smash one crate, carry the topmost crate to the raised platform, climb atop it, and exit north.',
      },
    ],
    chests: [
      { room: 'Worker’s Breakroom', lock: 'Unlocked', contents: 'Tovarisch (Hand Axe [B] + Wooden Grip [0]), Buckler [W|0], Leather Glove [L], Vera Bulb ×5, Cure Bulb ×5.' },
      { room: 'The Reckoning Room', lock: 'Unlocked', contents: 'Seventh Heaven (Gastraph Bow [B] + Simple Bolt [0]), Reinforced Glove [L], Vera Root ×3, Cure Root ×3.' },
      { room: 'Blackmarket of Wines', lock: 'Unlocked', contents: 'Cure Potion, Cure Bulb ×5.' },
      { room: 'Wine Cellar — The Gallows (First Visit)', lock: 'Unlocked', contents: 'Pelta Shield [W|1], Vera Bulb ×3, Yggdrasil’s Tears ×15.' },
      { room: 'The Hero’s Winehall', lock: 'Unlocked', contents: 'Rusty Nail (Spear [B] + Spiculum Pole [1]), Braveheart Gem, Cure Bulb ×3.' },
    ],
    pickups: [
      { id: 'pk-01-chamomile', name: 'Chamomile Sigil, Grimoire Guerir (Heal) & Grimoire Debile (Degenerate)', location: 'Wine Cellar — The Gallows (first visit)', category: 'grimoire' },
      { id: 'pk-01-gallows-chest', name: 'Mandel’s Rapier [B], Rusty Nail + Braveheart Gem & Pelta Shield Chest', location: 'Room of Cheap Red Wine, Hero’s Winehall & The Gallows', category: 'gear' },
    ],
    bosses: [
      {
        name: 'Minotaur',
        zoneAndClass: 'The Gallows · Beast · 278 HP / 5 MP',
        threats: 'Giga Rush (its long-reach club can hit you even up on the entry ledge).',
        strategy: [
          'Do not stay on the entry ledge with Seventh Heaven — run in close with Fandango and target its Head.',
          'Landing 2 hits on the Head disables Giga Rush, and 4–5 total hits win the fight. Drops Chamomile Sigil, Heal, and Degenerate.',
        ],
      },
      {
        name: 'Dullahan',
        zoneAndClass: 'The Hero’s Winehall · Evil · 185 HP / 25 MP',
        threats: 'Drain Heart; the Abdomen is a trap with high Evasion (48 dodge and 128 Chain Evasion, meaning follow-up Chain hits miss often).',
        strategy: [
          'Cast Degenerate, equip Mandel’s Rapier, and chain hits on the Arms (low 48 Chain Evasion and weak to thrusting strikes) instead of the Abdomen.',
          'Block sword swings with Impact Guard. One or two 8-hit Heavy Shot / Gain Life chains will finish him. Drops Grimoire Lux (Spirit Surge) and Elixirs.',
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
    newMechanics: [
      {
        name: 'Weapon Types, Classes & Elements',
        explanation:
          'Every weapon hits as Blunt, Edged, or Piercing and grows stronger against the enemy Classes (like Beast, Undead, or Dragon) and Elements (Fire, Water, Air, Earth, Light, Dark) you strike with it. Matching the right weapon type and element turns tiny hits into big damage.',
      },
      {
        name: 'Workshops & Forging (Work of Art)',
        explanation:
          'Inside a Workshop, you can repair worn gear, swap blades onto better grips, and combine two pieces of gear into a stronger one. You can attach gems, disassemble gear, and rename items anywhere from your menu.',
      },
    ],
    summary:
      'Grab the Pink Squirrel Blunt club and the strong Soul Kiss Silver Dagger, beat the 30-second Ghost mini-boss, unlock Workshop #1 (Work of Art: Wood, Leather, and Bronze), pick up Fixate in Alchemists’ Laboratory, and defeat Golem and Dragon.',
    steps: [
      'In Catacombs — Persecution Hall, place a crate against the west wall to climb up to Rodent-Ridden Chamber. Open the chest inside for the Pink Squirrel Blunt club and Cross Guard [1] grip — this elevated room is easy to miss when going for 100% map.',
      'Defeat the Ghost mini-boss in The Lamenting Mother within its 30-second timer, using Impact Guard to block Spiral Shock. Open the Shandy Gaff chest before leaving — walking back into Shrine to the Martyrs triggers an earthquake that opens the north door.',
      'In Hall of Dying Hope, climb the west Push Crate to reach Bandits’ Hideout and loot Soul Kiss (a Silver Piercing/Light dagger that stays strong all the way through the game). Then solve the 7-step crate and roll-stone puzzle in The Bloody Hallway.',
      'Open Workshop #1: Work of Art (in The Withered Spring, supporting Wood, Leather, and Bronze). Swap Fandango’s Scimitar onto your Cross Guard [1] grip and slot in the Braveheart Gem, then head south to The Beast’s Domain to defeat the two Lizardmen for the Lily Sigil and Antidote.',
      'Enter the Sanctum through the east Lily Sigil door. In Priests’ Confinement, jump off the southwest bookshelf to reach Alchemists’ Laboratory for Bosom Cleaver, the Dragonite Gem, and Grimoire Halte (Fixate — needed for moving platform puzzles later in the game).',
      'Defeat the Golem in Hall of Sacrilege with a Blunt weapon to its Body for a guaranteed Prostasia Grimoire, then defeat the Dragon in The Cleansing Chantry (equip Soul Kiss + Braveheart, cast Prostasia, and stand right under its Head) for a guaranteed Analyze Grimoire.',
    ],
    roomRoute: [
      'Catacombs: Hall of Sworn Revenge [Save, Container, Heal Trap W of circle] (N) → The Last Blessing [Hellhound wide Fire Breath] (N) → The Weeping Corridor [skirt Freeze Trap] (N) → Persecution Hall [detour W elevated crate door → Rodent-Ridden Chamber Chest #6] → back E (N).',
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
        solution: 'Prisoners’ Niche: break northmost Push Crate; push next Push Crate S ×1 (3 in a row); set one Carry Crate on each end, stand between them, stack S Carry Crate onto N Carry Crate, and jump-grab the wall. Passage of the Refugees: break middle Push Crate, place Carry Crate at N wall, climb, ride Cloudstone while hitting the Lizardman from range with Rusty Nail.',
      },
    ],
    chests: [
      { room: 'Catacombs — Rodent-Ridden Chamber', lock: 'Unlocked', contents: 'Pink Squirrel (Goblin Club [I] + Wooden Grip [0]), Cross Guard [1], Cuirass [L], Long Boots [L], Iocus Gem, Mana Root ×3, Cure Bulb ×3.' },
      { room: 'Catacombs — The Lamenting Mother', lock: 'Unlocked', contents: 'Shandy Gaff (Broad Sword [B] + Swept Hilt [0]), Knuckles [B], Elixir of Queens.' },
      { room: 'Catacombs — Bandits’ Hideout', lock: 'Unlocked', contents: 'Soul Kiss (Scramasax [S] + Swept Hilt [0]), Targe [B|1], Knuckles [B], Bear Mask [L], Haeralis Gem, Spirit Orison ×3, Eye of Argon ×3.' },
      { room: 'Sanctum — Alchemists’ Laboratory', lock: 'Unlocked', contents: 'Bosom Cleaver (Langdebeve [B] + Sand Face [1]), Dragonite Gem, Grimoire Halte (Fixate).' },
    ],
    pickups: [
      { id: 'pk-02-work-of-art', name: 'Workshop #1: Work of Art (Wood, Leather, Bronze) & Soul Kiss [S]', location: 'Catacombs — The Withered Spring & Bandits’ Hideout', category: 'workshop' },
      { id: 'pk-02-prostasia-analyze', name: 'Grimoire Halte (Fixate), Ameliorer (Prostasia) & Analyse (Analyze)', location: 'Sanctum — Alchemists’ Lab, Hall of Sacrilege & Cleansing Chantry', category: 'grimoire' },
    ],
    bosses: [
      {
        name: 'Ghost (30-Second Timer)',
        zoneAndClass: 'Catacombs — The Lamenting Mother · Phantom · 66 HP / 130 MP',
        threats: 'Degenerate, Mind Blast, and Spiral Shock; it warps between fixed spots and vanishes if the 30-second timer runs out.',
        strategy: [
          'This enemy resists Light, so skip Spirit Surge and ambush its warp points with Fandango (Edged).',
          'Use Impact Guard to block Spiral Shock, and open the chest before heading back to trigger the Shrine earthquake.',
        ],
      },
      {
        name: '2× Lizardmen',
        zoneAndClass: 'Catacombs — The Beast’s Domain · Dragon · 240 HP / 26 MP each',
        threats: 'Long-reach polearms; the fight begins halfway into the room (step onto the southeast dais for better footing).',
        strategy: [
          'Equip your Piercing Rapier and focus one Lizardman’s Arms or Body (0 Chain Evasion on the Body!) at a time.',
          'Drops Lily Sigil, Iron Spear + Spiculum Pole [1], Glaive [B], and Grimoire Antidote.',
        ],
      },
      {
        name: 'Golem',
        zoneAndClass: 'Sanctum — Hall of Sacrilege · Evil · 240 HP / 15 MP',
        threats: 'Granite Punch (can be blocked with Impact Guard).',
        strategy: [
          'Stand right beneath its armpits so it wastes turns shuffling back, cast Degenerate, and chain Blunt hits on its Body (with Pink Squirrel or Bosom Cleaver).',
          'Guaranteed Grimoire Ameliorer (Prostasia) and Elixir of Dragoons.',
        ],
      },
      {
        name: 'Dragon',
        zoneAndClass: 'Sanctum — The Cleansing Chantry · Dragon · 480 HP / 0 MP',
        threats: 'Thermal Breath (area fire), Tail Attack, and Bite; immune to Degenerate, and its Tail has high Evasion.',
        strategy: [
          'Equip Soul Kiss [S] with the Braveheart Gem (or Dragonite), cast Prostasia on Ashley, and stand right up against its chest underneath its Head — this stops it from ever using Thermal Breath!',
          'Chain hits on its Head and use Impact Guard on Bites and Tail Attacks. Guaranteed Grimoire Analyse.',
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
    newMechanics: [
      {
        name: 'Phantom Points (PP) & Break Arts',
        explanation:
          'Attacking builds Phantom Points (PP) on your weapon, and taking hits builds PP on your shield — boosting attack power and defense when full (sheathe your weapon out of combat so PP stays charged). Defeating enough enemies with one weapon style also unlocks Break Arts — strong special moves that cost HP instead of raising RISK.',
      },
    ],
    summary:
      'Unlock Workshop #2 (The Magic Hammer: Bronze and Iron), defeat Duane’s squad for the Crimson Key, Magnolia Frau [S], Unlock, and Explosion, forge a Hagane Rapier, and clear Abandoned Mines B1 (Wyvern, Fire Elemental, Ogre, and chests).',
    steps: [
      'Open Workshop #2: The Magic Hammer off The Rene Coastroad (supports Bronze and Iron). Step west to Rue Mal Fallde to see the blocked-street scene, then go south from Rue Vermillion to Tircolas Flow.',
      'Defeat Sarjik, Bejart, and Duane in Tircolas Flow to earn the Crimson Key, Magnolia Frau (a Silver Wizard Staff with Sand Face [1]), Grimoire Demolir (Explosion), and Grimoire Clef (Unlock).',
      'Workshop Upgrade: Combine Mandel’s Bronze Rapier with Sarjik’s Iron Rapier at The Magic Hammer to forge a stronger Hagane Rapier [H] — it will carry you through the next dungeon’s dragon boss.',
      'Use the Crimson Key on the west door at Rue Vermillion, fight across City Walls West (3 rooms), and descend into Abandoned Mines B1.',
      'Sweep Abandoned Mines B1: defeat the Mimic and cast Unlock in Miners’ Resting Hall (Stinger, Salamander Ruby, and Eureka), clear Coal Mine Storage (step behind the chest to trigger Trap Clear, then grab Undine Jasper and the Fern Sigil), defeat the Wyvern (Hyacinth Sigil and Pyro Guard), sprint through the 15-second hall in The Passion of Lovers, open Rust in Peace with Unlock (Salamander Ring and Frost Fusion), and defeat Fire Elemental and Ogre.',
      'Locked Side Door Note: Just north of The Dark Tunnel is a locked silver door leading to Mining Regrets. You cannot open it yet, so plan to come back once you earn its key later in the game — and hold onto the rare polearm you find inside rather than selling or discarding it!',
    ],
    roomRoute: [
      'Town Center West: Rue Vermillion [Save] (E) → The Rene Coastroad [S → Workshop #2 The Magic Hammer; E outcrop has Heal Trap] (W to Rue Mal Fallde cutscene) → back to Rue Vermillion (S) → Tircolas Flow [BOSS: Duane, Bejart & Sarjik → Crimson Key + Magnolia Frau + Unlock + Explosion].',
      'Return to Rue Vermillion → use Crimson Key on W door → City Walls West: Students of Death (S) → The Gabled Hall [defeat Zombie Knights to unlock] (S) → Where the Master Fell (S).',
      'Abandoned Mines B1: Dreamer’s Entrance [Stirges] (S) → The Crossing [Save] → W detour: Miners’ Resting Hall [Mimic + Chest #10 Unlock → Eureka] → back E → E detour: Conflict and Accord (S) → The End of the Line [locked room] (S) → The Earthquake’s Mark [skirt Eruption trap 2 tiles before E door] (E) → Coal Mine Storage [step behind chest for Trap Clear; Chest #11 Fern Sigil + Undine Jasper].',
      'Back to The Crossing (S) → The Suicide King (S) → The Battle’s Beginning [BOSS: Wyvern → Hyacinth Sigil] (S) → What Lies Ahead? (S) → The Fruits of Friendship [Cloudstone + Push Crate] (N) → The Earthquake’s Mark (upper) → use Hyacinth Sigil on S door.',
      'The Passion of Lovers [15-second sprint straight through] → The Hall of Hope [run past Hellhound if you do not finish it in one chain] → The Dark Tunnel [Save] → N detour: Everwant Passage [locked silver door → Mining Regrets Chest #13 on a later return!] → E detour: Rust in Peace [Mimic + Chest #12 Unlock → Salamander Ring + Frost Fusion].',
      'From The Dark Tunnel (S) → The Smeltry [BOSS: Fire Elemental] (S) → Clash of Hyaenas [crates + Cloudstone] (S) → Greed Knows no Bounds (S) → Live Long and Prosper [use Fern Sigil] (S) → Pray to the Mineral Gods (S) → Traitor’s Parting [BOSS: Ogre → Terra Guard] (S) → exit to Town Center West — Rue Bouquet.',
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
      { room: 'Abandoned Mines B1 — Mining Regrets (Later Return)', lock: 'Unlocked', contents: 'White Cargo (rare Voulge + Winged Pole [0]), Polaris Gem, Mana Potion ×3. Keep this rare polearm — it saves hours of late-game weapon crafting!' },
    ],
    pickups: [
      { id: 'pk-03-magic-hammer', name: 'Workshop #2: The Magic Hammer (Bronze, Iron) & Magnolia Frau [S]', location: 'The Rene Coastroad & Tircolas Flow (Duane)', category: 'workshop' },
      { id: 'pk-03-crimson-key', name: 'Crimson Key, Hyacinth & Fern Sigils, Unlock, Explosion & Eureka', location: 'Tircolas Flow & Abandoned Mines B1', category: 'key' },
    ],
    bosses: [
      {
        name: 'Duane, Bejart & Sarjik',
        zoneAndClass: 'Town Center West — Tircolas Flow · Human · 265 / 190 / 180 HP',
        threats: 'Duane casts Explosion Lv. 1 and Poison Mist from the upper slope; every limb has very high Chain Evasion (192); his Silver staff hits with Light affinity.',
        strategy: [
          'Wait at the bottom of the slope so you only fight one at a time: defeat Sarjik (Edged) first, then Bejart (Piercing or Edged with Degenerate) when he runs down.',
          'Cast Prostasia, sprint right up to Duane (standing point-blank stops Explosion), and land single Edged hits or the Vile Scar Break Art on his Head (stops spells) and Legs (use Shadow Guard against his staff). Drops Crimson Key, Magnolia Frau [S], Rapier [I], Guisarme [B], Unlock, and Explosion.',
        ],
      },
      {
        name: 'Wyvern',
        zoneAndClass: 'Mines B1 — The Battle’s Beginning · Dragon · 340 HP / 0 MP',
        threats: 'Fire Breath and quick flanking movement.',
        strategy: [
          'Slot Dragonite into an Edged weapon (or use Blunt on its Body), put Salamander Ruby in your shield, set Fireproof on Defense, and cast Prostasia and Degenerate.',
          'Stay close and circle around to hit its Tail (staying close suppresses Fire Breath). Drops Hyacinth Sigil and Pyro Guard.',
        ],
      },
      {
        name: 'Fire Elemental',
        zoneAndClass: 'Mines B1 — The Smeltry · Phantom · 320 HP / 140 MP',
        threats: 'Fireball and Flame Sphere Lv. 1; its Arms have high Chain Evasion.',
        strategy: [
          'Slot Undine Jasper into a Blunt weapon, put Salamander Ruby in your shield, equip the Salamander Ring, and cast Frost Fusion and Degenerate.',
          'Chain hits on its Body (avoid the Arms) to finish it in one or two chains. Drops Flame Sphere and Mana Tonic.',
        ],
      },
      {
        name: 'Ogre',
        zoneAndClass: 'Mines B1 — Traitor’s Parting · Beast · 540 HP / 35 MP',
        threats: 'Heavy club swings; every part except its Chest has high Chain Evasion.',
        strategy: [
          'Equip a Piercing weapon with Salamander Ruby, cast Prostasia and Degenerate, and chain hits on its Chest only.',
          'Block its swings with Impact Guard. Drops Grimoire Rempart (Terra Guard) and Elixir of Kings.',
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
      'Head through southern Town Center West into Undercity West (Giant Crab for Luft Fusion), follow the full 26-room Snowfly Forest loop (Earth Dragon for Bronze Key, plus Grissom & Dark Crusader for Magic Ward), and beat the 20-second City Walls South gate.',
    steps: [
      'From Rue Bouquet, visit Villeport Way for a story scene, then loop north via the Tircolas Flow Cloudstone to Rue Mal Fallde and back to The Magic Hammer to forge Hagane upgrades. Return to the upper ledge of Rue Sant D’alsa, cross Dinas Walk, and drop through the Villeport Way gate into Undercity West.',
      'In Undercity West, step briefly into Sewer of Ravenous Rats (to map it) before heading south to Underdark Fishmarket to defeat Giant Crab for Luft Fusion. Continue south into Snowfly Forest.',
      'Snowfly Forest (26 countable rooms, map hidden by a Paling): Follow the full 26-room loop in Room-by-Room Directions below so you do not miss any dead-end clearings (Traces of the Beast, The Birds and the Bees, The Giving Trees, The Woodcutter’s Run, The Wolves’ Choice, Howl of the Wolf King, The Hollow Hills, and The Silent Hedges). Defeat Ichthious along the way for Faerie Wings.',
      'Defeat the Earth Dragon in Return to the Land: equip Terra Ward, cast Terra Guard while sprinting under its Head, then cast Luft Fusion and chain its Head with your Hagane Rapier + Dragonite to earn the Bronze Key and Aero Guard.',
      'Open the chest in Forest River (Djinn Amber, Sylphid Ring, Knuckle Guard [2], Invigorate, plus a Save Circle and Container). Then defeat Dark Crusader and Father Grissom in Hewn from Nature: do not hit your ally Sydney, take down Dark Crusader’s Legs first, and cast the Tarnish Grimoire it drops onto Grissom to claim Magic Ward and Soil Fusion.',
      'Exit through The Wood Gate into City Walls South, beat the 20-second timed room in Swords for the Land (2 Lizardmen and a Blood Lizard), unlatch the north shortcut in In Wait of the Foe back to Town Center West, and continue east to The Keep.',
    ],
    roomRoute: [
      'Town West (South) & Undercity West I: Rue Bouquet [Save] (W) → Glacialdra Kirk Ruins [S → Rue Sant D’alsa → W Villeport Way scene; N → Tircolas Flow Cloudstone → NE Rue Mal Fallde → E The Rene Coastroad/Magic Hammer] → return to Rue Sant D’alsa upper ledge → Dinas Walk → Villeport Way gate down → The Bread Peddler’s Way (E) → Way of the Mother Lode [E detour: Sewer of Ravenous Rats] (S) → Underdark Fishmarket [BOSS: Giant Crab] (S) → The Sunless Way [Save; E dead-end Hall of Poverty / Washing-Woman’s Way] (W) → Remembering Days of Yore (S) → Where the Hunter Climbed (S to Snowfly Forest).',
      'Snowfly Forest 18-Room Quick Route (Story Only): Faerie Circle (S) → The Hunt Begins (S) → Which Way Home (E) → The Wounded Boar (E) → Golden Egg Way (E) → Fluttering Hope (S) → Return to the Land [Earth Dragon] (S) → The Spirit Trees (N) → They Also Feed (W) → The Yellow Wood (S) → Where Soft Rains Fell (S) → Forest River [Chest #14] (NE) → Lamenting to the Moon (N) → Running with the Wolves (E) → You Are the Prey (N) → The Secret Path (N) → Hewn from Nature [Grissom + Dark Crusader, Chest #15] (N) → The Wood Gate (N).',
      'Snowfly Forest 26-Room 100% Map Sweep (Part 1, Rooms 1–16): The Faerie Circle [Save] (S) → The Hunt Begins (S) → Which Way Home (E) → The Wounded Boar (E) → Golden Egg Way (E) → Fluttering Hope (S) → Return to the Land [Earth Dragon → Bronze Key] (N back to Fluttering Hope, then E) → Traces of the Beast (E) → The Yellow Wood (E) → They Also Feed (E) → The Birds and the Bees (E) → The Giving Trees (W) → The Spirit Trees (N) → They Also Feed (W) → The Yellow Wood (S) → Where Soft Rains Fell [Fire Elemental] (S) → Forest River [Save, Container, Chest #14] (NE).',
      'Snowfly Forest 26-Room 100% Map Sweep (Part 2, Rooms 17–26): Lamenting to the Moon (W) → The Wolves’ Choice (W) → The Woodcutter’s Run (E) → The Wolves’ Choice (E) → Lamenting to the Moon (E) → Howl of the Wolf King (S) → The Hollow Hills (E) → Running with the Wolves [Fire Elemental] (E) → You Are the Prey (E) → The Silent Hedges (E) → Lamenting to the Moon (N) → Running with the Wolves (E) → You Are the Prey (N) → The Secret Path (N) → Hewn from Nature [Grissom + Dark Crusader, Chest #15] (N) → The Wood Gate [Save] (N to City Walls South).',
      'City Walls South: The Weeping Boy (E) → Swords for the Land [20-second timed room: 2× Lizardman + Blood Lizard] (E) → In Wait of the Foe [unlatch N shortcut, continue E] → Where Weary Riders Rest (E) → The Boy’s Training Room (E to The Keep).',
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
        threats: 'Aqua Bubble and Tidal Rush; its Mouth has high Chain Evasion.',
        strategy: [
          'Take off the Salamander Ring first! Slot Salamander Ruby on a Blunt weapon and Undine Jasper on your shield, and set Impact Guard, Aqua Ward, and Numbing Claw.',
          'Chain hits on its Arms (avoid the Mouth) and finish with Numbing Claw to lock it down. Drops Grimoire Sylphe (Luft Fusion).',
        ],
      },
      {
        name: 'Earth Dragon',
        zoneAndClass: 'Snowfly Forest — Return to the Land · Dragon · 510 HP / 0 MP',
        threats: 'Acid Breath and Tail Attack.',
        strategy: [
          'Equip your Hagane Rapier [H] with the Dragonite Gem, put White Queen on your shield, set Terra Ward on Defense, and cast Terra Guard while sprinting right under its Head.',
          'Once underneath its Head, cast Luft Fusion and chain hits on its Head to finish it safely. Drops Bronze Key and Grimoire Parebrise (Aero Guard).',
        ],
      },
      {
        name: 'Father Grissom & Dark Crusader (with ally Sydney)',
        zoneAndClass: 'Snowfly Forest — Hewn from Nature · Human (280 HP) & Evil (380 HP)',
        threats: 'Grissom’s Thunderburst Lv. 2 (heavy area Air spell) and Drain Mind; Dark Crusader raises its own stats.',
        strategy: [
          'Do not attack Sydney (he heals and casts Prostasia on you if nearby). Equip Sylphid Ring and Windbreak, slot Djinn Amber on a Piercing weapon, cast Luft Fusion, Invigorate, and Degenerate on Dark Crusader, and chain its Legs (lowest Chain Evasion at 32; Dulling Impact stops its stat spells).',
          'Dark Crusader drops Angel Wing [H] and Grimoire Deteriorer (Tarnish). Move Djinn Amber to your shield, switch to an Edged weapon, cast Tarnish on Grissom, and stand close to chain his Legs. Grissom drops Shillelagh [H], Grimoire Annuler (Magic Ward), and Soil Fusion.',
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
    newMechanics: [
      {
        name: 'Silver & Damascus Forging (Metal Works)',
        explanation:
          'Town Center East’s Metal Works is your first-playthrough workshop for precious Silver and Damascus gear. It cannot mix Silver or Damascus with lower metals yet, so keep any rare Damascus gear you find safe for later.',
      },
    ],
    summary:
      'Make a quick detour into Iron Maiden B1 — The Cauldron (no Iron Key needed!) for the Mandrake Sigil and Exorcism, unlock Keane’s Crafts (your first Hagane forge), defeat Rosencrantz, grab the Cattleya Sigil from Dark Elemental in Undercity West, and open Junction Point and Metal Works.',
    steps: [
      'From The Keep — The Soldier’s Bedding, take the unlocked south door down to Iron Maiden B1 (The Cage into The Cauldron) right away. Defeat the timed Wraith and two Gargoyles for the Mandrake Sigil and a guaranteed Grimoire Exsorcer (Exorcism).',
      'Walk east across the four Keep Time Trial halls (leaving the eight sealed sigil doors for later) to The Warrior’s Rest. Unlock Workshop #3: Keane’s Crafts (Bronze, Iron, and Hagane — attach Knuckle Guard [2] to your Piercing weapon), save, and defeat Rosencrantz at the north exit.',
      'In Town Center South, unlatch the Valdiman Gates shortcut, then use the Mandrake Sigil at Rue Aliano to enter The House Khazabas (cast Unlock on the chest for Grimoire Muet / Silence). Jump the gap at Zebel Walk, pass Rue Valnac, and enter City Walls East.',
      'Head down City Walls East (5 rooms, unlatching the Rue Valnac shortcut in The Invaders are Found) into Undercity West — Fear of the Fall. Defeat Dark Elemental for the Cattleya Sigil and Grimoire Meteore (Meteor), loot The Children’s Hideout (Sweet Death Silver Shamshir and Dispel), and step north through Corner of Prayers, Hope Obstructed, and Work, Then Die for map completion (turn back south before the one-way drop into Bandits’ Hollow so you can finish Town South first).',
      'Single-Playthrough Spawn Tip (City Walls North — From Boy to Hero): Once you open City Walls North in Stop 6, Blood Lizards appear there and drop great gear (a second lizard spawns if your HP is 220 or higher). They disappear for the rest of the run once you defeat Tieger & Neesa and enter Limestone Quarry from Undercity West, replaced by the Phantom Training Dummy.',
      'In Town Center East (reached after passing through Abandoned Mines B2 in Stop 7), unlock Workshop #4: Junction Point (Rue Crimnade with the Cattleya Sigil — Wood through Hagane) and Workshop #5: Metal Works (Rue Fisserano — your only first-playthrough Silver and Damascus workshop). After Temple of Kiltia in Stop 8, jump north from Plateia Lumitar to loot Gharmes Walk (needs Chest Key) and The House Gilgitte.',
    ],
    roomRoute: [
      'The Keep & Cauldron Detour: The Soldier’s Bedding [detour S → Iron Maiden B1 The Cage → The Cauldron MINI-BOSS: Wraith + 2× Gargoyles → Mandrake Sigil + Exorcism; return N] → A Storm of Arrows (E) → Urge the Boy On (E) → A Taste of the Spoils (E) → Wiping Blood from Blades (E) → The Warrior’s Rest [Save; Chest #16 needs Chest Key later; E → Workshop #3 Keane’s Crafts] → N door [MINI-BOSS: Rosencrantz].',
      'Town Center South & City Walls East: Forcas Rise [detour W → Valdiman Gates Save & unlatch shortcut] (SE) → Rue Aliano [use Mandrake Sigil] → The House Khazabas [Chest #17 Unlock] → Zebel Walk [jump gap] → Rue Valnac → City Walls East: Train and Grow Strong [sealed door S for a future playthrough] (N) → The Squire’s Gathering (N) → The Invaders are Found [unlatch W shortcut to Rue Valnac] (N) → The Dream Weavers (N) → The Cornered Savage (down).',
      'Undercity West (South Side): Fear of the Fall [BOSS: Dark Elemental → Cattleya Sigil + Meteor] → Sinner’s Corner [Save] → detour W to The Children’s Hideout [Chest #18 Sweet Death + Dispel] → detour E to Corner of Prayers [locked gold door E for a future playthrough] → N to Hope Obstructed → Work, Then Die [Mines B2 connector room! Return S before the one-way drop].',
      'Return via City Walls East → Rue Valnac → Forcas Rise [climb rooftops, sheathe weapon, jump to NE roof] (E) → Rue Faltes → Rue Morgue [use Bronze Key to enter Abandoned Mines B2].',
      'Town Center East (entered from Undercity West — Tears from Empty Sockets after Mines B2): Rue Lejour [Save] (N) → Kesch Bridge [Save; E connects to City Walls North] (W) → Rue Crimnade [use Cattleya Sigil W → Workshop #4 Junction Point; lower N door] → Rue Fisserano [Workshop #5 Metal Works; climb ledge W] → Shasras Hill Park [use Bronze Key on gate down to Undercity East].',
      'Town Center East North Wing (after exiting Temple of Kiltia at Plateia Lumitar): Plateia Lumitar [Save] (jump N) → Gharmes Walk [Evil Dummy; Chest #20 Chest Key] (E) → The House Gilgitte [Chest #21; unlatch E door back to Rue Crimnade].',
    ],
    chests: [
      { room: 'The Keep — The Warrior’s Rest (Revisit with Chest Key)', lock: 'Chest Key', contents: 'Sweet Sorrow (Francisca [I] + Gendarme [2]), Tower Shield [I|1], Death Queen Gem, Sallet [H], Sorcerer’s Reagent ×3.' },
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
        threats: 'Wraith casts Silence, Mind Blast, and Reaper’s Scythe under a timer; Gargoyle Wings have 50% Chain Evasion.',
        strategy: [
          'Rush the Wraith first with an Edged/Light weapon (keep swinging even if Silence lands). Then switch to Piercing with Earth or Fire and target the Gargoyles’ Arms instead of their Wings.',
          'Guaranteed Mandrake Sigil and Grimoire Exsorcer (Exorcism).',
        ],
      },
      {
        name: 'Rosencrantz',
        zoneAndClass: 'The Keep — The Warrior’s Rest (N exit) · Human · 480 HP / 25 MP',
        threats: 'Completely immune to all magic; high Chain Evasion (128); uses Sword Break Arts (use Aqua Ward against Cherry Ronde and Shadow Guard against Papillon Reel).',
        strategy: [
          'Slot Djinn Amber and Sylphid Topaz into a Piercing weapon (with Knuckle Guard), cast Prostasia and Invigorate on Ashley, and target his Right Arm (weak to Air).',
          'You can also hit his Fire-weak Body with a Fire-boosted Break Art (Vile Scar with Salamander Ruby).',
        ],
      },
      {
        name: 'Dark Elemental',
        zoneAndClass: 'Undercity West — Fear of the Fall · Phantom · 380 HP / 160 MP',
        threats: 'Dark Chant and Meteor Lv. 1.',
        strategy: [
          'Equip Soul Kiss [S] (Light) with Braveheart, slot Manabreaker in your shield, set Demonscale on Defense, and cast Prostasia, Invigorate, Magic Ward, and Degenerate.',
          'Chain hits on its Body for a quick win. Drops Cattleya Sigil (opens Junction Point) and Grimoire Meteore (Meteor).',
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
      'RAREST NON-BOSS GRIMOIRE: Grimoire Banish drops ONLY from the Harpy in Undercity East (Arms Against Invaders) at ~5.1% (13/255)! Also defeat the Lich in Bazaar of the Bizarre to automatically learn Teleportation (there is no Grimoire for it).',
    newMechanics: [
      {
        name: 'Teleportation',
        explanation:
          'Defeating the Lich in Bazaar of the Bizarre automatically teaches Teleportation. Stand inside any Magic Circle and cast it to fast-travel to any other circle you have already visited.',
      },
    ],
    summary:
      'Enter Undercity East from Shasras Hill Park using the Bronze Key. Learn Teleportation, claim the Iron Key and Enlighten, and pick up the Stock Sigil for a later visit to The Gallows. Continue through the Iron Key doors for the Clematis Sigil and farm Banish if you want it now.',
    steps: [
      'Enter Undercity East through Shasras Hill Park with the Bronze Key. You can farm Quicksilvers in Hall to a New World if you want extra Silver Daggers, then defeat the Harpy in Place of Free Words for a guaranteed Grimoire Intensite (Herakles — your go-to STR boost).',
      'Defeat the Lich in Bazaar of the Bizarre (keep Magic Ward up and rush its Arms) to automatically learn Teleportation (costs 15 + 4 × Circles MP) and earn the Eulelia Sigil and Agales’ Chain.',
      'From Noble Gold and Silk, detour west to Weapons Not Allowed (use Magic Ward against the Lich) for the Iron Key and Grimoire Nuageux (Psychodrain), then unlock the east Iron Key door to A Knight Sells his Sword.',
      'Head south to Gemsword Blackmarket to defeat Nightstalker — the only enchanted armor where the Abdomen is the one safe part to chain (0 Chain Evasion, while every other body part has 255 Chain Evasion and dodges follow-ups). You earn the Melissa Sigil and Grimoire Eclairer (Enlighten), then grab the Stock Sigil and Grimoire Tardif (Leadbones) in Sale of the Sword.',
      'Iron Key Sweep: Exit north through City Walls North (beating the 30-second Dark Elemental room in Destruction and Rebirth, passing From Boy to Hero, and reaching Kesch Bridge). Teleport to Undercity West — The Sunless Way, go west to Remembering Days of Yore, and open the west Iron Key door to Larder for a Lean Winter for the Clematis Sigil.',
      'Return to City Walls North — From Boy to Hero, use the Clematis Sigil on the north door, and descend through A Welcome Invasion into northern Undercity East. Farm the Harpy in Arms Against Invaders for Grimoire Banish at ~5.1% (13/255) — the only place it drops — step on the Clear Trap along the north wall of Catspaw Blackmarket for the Aster Sigil and Stun Cloud, and defeat Tieger & Neesa (focus Neesa!) on your way back through Where Black Waters Ran.',
      'Hold onto the Stock Sigil for now — wait until you win the Chest Key from Wyvern Knight in Stop 8 before returning to The Gallows for the Damascus Circle Shield.',
    ],
    roomRoute: [
      'Undercity East (South Wing): Hall to a New World [2× Quicksilver] (S) → Place of Free Words [MINI-BOSS: Harpy → Herakles] (S) → Bazaar of the Bizarre [BOSS: Lich → Teleportation + Eulelia Sigil] (E) → Noble Gold and Silk [W detour: Weapons Not Allowed Chest #22 → Iron Key + Psychodrain; use Iron Key on E door] → A Knight Sells his Sword [S detour: Gemsword Blackmarket BOSS: Nightstalker → Melissa Sigil + Enlighten → The Pirate’s Son → W to Sale of the Sword Chest #23 → Stock Sigil + Leadbones] → back to A Knight Sells his Sword (N).',
      'City Walls North (6 rooms): Traces of Invasion Past [Dark Elemental; Iron Key door] (N) → From Squire to Knight (N) → Be for Battle Prepared (N) → Destruction and Rebirth [30s timed Dark Elemental] (N) → From Boy to Hero [farm Blood Lizards before entering Quarry; W → Kesch Bridge Save Circle; N door needs Clematis Sigil].',
      'Clematis Detour: Teleport to Undercity West — The Sunless Way (W) → Remembering Days of Yore [W Iron Key door] → Larder for a Lean Winter [Lich + 2× Dark Skeleton; Chest #19 Clematis Sigil].',
      'Undercity East (North Wing): Return to City Walls North — From Boy to Hero → use Clematis Sigil on N door → A Welcome Invasion (down) → The Greengrocer’s Stair (N) → Where Black Waters Ran (N) → Arms Against Invaders [farm Harpy for Grimoire Banish at ~5.1% (13/255)] (W) → Catspaw Blackmarket [N wall Clear Trap; Chest #24 Aster Sigil + Stun Cloud] → backtrack S through Where Black Waters Ran [BOSS: Tieger & Neesa] → exit S.',
    ],
    chests: [
      { room: 'Undercity East — Weapons Not Allowed', lock: 'Unlocked', contents: 'Mojito (Falchion [B] + Counter Guard [1]), Stone Bullet [1], Titan’s Ring, Grimoire Nuageux (Psychodrain), Iron Key.' },
      { room: 'Undercity East — Sale of the Sword', lock: 'Unlocked', contents: 'Ahlspies [1], Pushpaka, Grimoire Tardif (Leadbones), Stock Sigil.' },
      { room: 'Undercity East — Catspaw Blackmarket', lock: 'Unlocked', contents: 'Round Shield [H|2], Dark Queen Gem, Grimoire Paralysie (Stun Cloud), Aster Sigil.' },
    ],
    pickups: [
      { id: 'pk-06-teleport', name: 'Teleportation Spell (Learned Automatically) & Eulelia Sigil', location: 'Undercity East — Bazaar of the Bizarre (Lich)', category: 'grimoire' },
      { id: 'pk-06-herakles-banish', name: 'Iron Key, Herakles, Enlighten, Leadbones, Banish ~5.1% (13/255) & Melissa/Stock/Aster Sigils', location: 'Undercity East (All Rooms)', category: 'grimoire' },
    ],
    bosses: [
      {
        name: 'Harpy & Lich',
        zoneAndClass: 'Place of Free Words (Beast, 210 HP) & Bazaar of the Bizarre (Evil, 120 HP)',
        threats: 'Harpy casts Banish (instant KO!) and Blasphemous Howl; Lich teleports and casts Radial Surge Lv. 1.',
        strategy: [
          'Cast Magic Ward before fighting the Harpy, then chain its Legs with a Light/Piercing weapon (Soul Kiss) for a quick kill and a guaranteed Herakles Grimoire.',
          'Keep Magic Ward active as you enter Bazaar of the Bizarre, rush the Lich, and chain its Arms for a fast win — automatically teaching Teleportation and dropping Eulelia Sigil and Agales’ Chain.',
        ],
      },
      {
        name: 'Nightstalker',
        zoneAndClass: 'Undercity East — Gemsword Blackmarket · Evil · 260 HP / 110 MP',
        threats: 'Degenerate and Tarnish; its Arms, Chest, and Legs all have 255 Chain Evasion and dodge follow-up Chain hits.',
        strategy: [
          'This is the ONLY enchanted armor where the Abdomen is the right target (0 Chain Evasion and 50 Evasion). Equip a Piercing Light/Physical weapon (Soul Kiss with Braveheart and Demonia).',
          'Cast Prostasia and Invigorate on Ashley, cast Degenerate and Tarnish on Nightstalker, and end your chains with Dulling Impact so it wastes turns casting Magic Cancel. Drops Melissa Sigil and Enlighten.',
        ],
      },
      {
        name: 'Tieger & Neesa',
        zoneAndClass: 'Undercity East — Where Black Waters Ran · Human · 540 HP & 450 HP',
        threats: 'Tieger uses Great Axe Break Arts, Degenerate, and Silence; Neesa uses Heavy Mace Break Arts (Quickshock causes Numbness) and Heal.',
        strategy: [
          'The fight ends the moment EITHER enemy falls — focus on Neesa, who has lower HP and lower Chain Evasion.',
          'Equip a Physical Edged or Piercing weapon (Titan Malachite, Braveheart, and Haeralis), put Haeralis and Powerfist on your shield, set Absorb Damage and Ward on Defense, cast Prostasia and Herakles, and chain Neesa’s Body.',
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
      'Clear the 3-minute chase in Abandoned Mines B2 (Earth Elemental and Sky Dragon for the Tearose Sigil) and sweep all 31 rooms of Limestone Quarry — including both East and West paths from The Ore Road, hidden Excavated Hollow, the 4-room Silver Key wing, and the late-game Gold Key chest.',
    steps: [
      'Route Order Reminder: You first walk through Abandoned Mines B2 right after Town Center South (via the Bronze Key door at Rue Morgue) to reach Undercity West — The Crumbling Market and Town Center East. Later, come back with the Iron Key (Delusions of Happiness) and Chest Key (Hidden Resources), and enter Limestone Quarry through the Iron Key door at Undercity West — The Sunless Way.',
      'Mines B2 3-Minute Chase (from Treaty Room): Make a loot pass first to open both side chests — Acolyte’s Burial Vault (Surging Balm) and Suicidal Desires (hit the Clear Trap on the north wall, then grab Barbut [S] and Gnome Bracelet). Let the timer reset you to Treaty Room if needed, then run the fast path east through Way of Lost Children, Desire’s Passage, Senses Lost, Crossing of Blood, Fool’s Gold, Fool’s Loss, Tomb of the Reborn (Earth Elemental), and The Lunatic Veins to Bandits’ Hollow.',
      'From Bandits’ Hollow, defeat Sky Dragon in Dining in Darkness for the Tearose Sigil (opens deeper Iron Maiden B1) and Drain Mind. Exit through Subtellurian Horrors (use Fixate on the Cloudstone) to The Crumbling Market, and later return with the Iron Key (Delusions of Happiness for Kris [D] and Spark Fusion) and Chest Key (Hidden Resources for Kudi [S] and Restoration).',
      'Limestone Quarry (31 rooms): Enter from Undercity West — The Sunless Way with the Iron Key, defeat Water Elemental in Dream of the Holy Land for Avalanche, and open the Aster Sigil door to The Ore Road.',
      'Easy-to-Miss Map Split — Walk BOTH Forks from The Ore Road: Take the West loop (Atone for Eternity, Stair to Sanctuary, the timed fight in The Fallen Hall, and The Rotten Core) AND the East loop (The Air Stirs, Bonds of Friendship chest, Bacchus is Cheap, the timed fight in Screams of the Wounded, and The Ore-Bearers) so both sides meet at The Dreamer’s Climb (Eulelia Sigil).',
      'More Hidden Rooms: Check Excavated Hollow east off Way Down — it sits tucked underneath another room on the 3D map and holds the Elephant [3] top grip plus Flame Sphere. Defeat Snow Dragon (Edged Fire to its Head for Aqua Guard), solve Tunnel of the Heartless (or skip it with a Faerie Wing and Invigorate), and after claiming the Silver Key in Temple of Kiltia sweep the 4-room Auction Block Silver Key wing (Ascension, Where the Serpent Hunts, Drowned in Fleeting Joy, and Ants Prepare for Winter).',
    ],
    roomRoute: [
      'Abandoned Mines B2 (Enter from Town South — Rue Morgue, Bronze Key): Corridor of Shade (E) → Revelation Shaft [Push/Carry Crate + Cloudstone] (S) → Gambler’s Passage (S) → The Miner’s End [BOSS: Air Elemental → Thunderburst] (S) → Treaty Room [Save].',
      'Mines B2 Timed Loot Pass (3:00 timer): Way of Lost Children [W → Hidden Resources Chest #26 with Chest Key later; go E] → Desire’s Passage [Cure Trap near E exit] (E) → Senses Lost (N) → Crossing of Blood (N) → The Abandoned Catspaw (W) → Hall of Contemplation (N) → Hall of the Empty Sconce (E) → Acolyte’s Burial Vault [Chest #27] → back W → S ×2 → The Fallen Bricklayer (S) → Cry of the Beast (S) → The Ore of Legend [W → Suicidal Desires Clear Trap N wall, Chest #28] → E → Lambs to the Slaughter [Heal Trap S wall] (E) → A Wager of Noble Gold (N) → Kilroy Was Here (N) → Fool’s Gold, Fool’s Loss (N) → Tomb of the Reborn [BOSS: Earth Elemental] (N) → The Lunatic Veins (E) → Bandits’ Hollow [Save; E Iron Key → Delusions of Happiness Chest #25; NW → Dining in Darkness BOSS: Sky Dragon → Tearose Sigil → Subtellurian Horrors → Undercity West Crumbling Market]. (Note: Mines B2 room Work, Then Die is reached from Undercity West — Corner of Prayers → Hope Obstructed.)',
      'Limestone Quarry (Enter from Undercity West — The Sunless Way, Iron Key): Dark Abhors Light [Save] (S) → Dream of the Holy Land [BOSS: Water Elemental → Avalanche; use Aster Sigil S] → The Ore Road [Save].',
      'Quarry West + East Loops (for 100% Map): Sweep W loop (Atone for Eternity → Stair to Sanctuary → The Fallen Hall → The Rotten Core → The Dreamer’s Climb) AND E loop (The Air Stirs [E → Bonds of Friendship Chest #29] → N Bacchus is Cheap → Screams of the Wounded → The Ore-Bearers → W The Dreamer’s Climb [Blue Magnetic stack; use Eulelia Sigil N]).',
      'Quarry Deep Wing: Sinner’s Sustenance (N) → The Timely Dew of Sleep [E Gold Key door after clearing the game → Companions in Arms Chest #33 Curse] (W) → The Auction Block [Save; N Silver Key wing: Ascension → Where the Serpent Hunts → Drowned in Fleeting Joy Chest #32 & Ants Prepare for Winter ↔ Temple of Kiltia] (W) → The Laborer’s Bonfire [W → Stone and Sulfurous Fire Chest #30 Drain Heart; reset blocks, use Melissa Sigil S] → Torture Without End [BOSS: Ogre Lord] → Way Down [Save; E → Excavated Hollow Chest #31 Elephant [3]] (S).',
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
        solution: 'Faerie Wing Skip: use a Faerie Wing, cast Invigorate, and jump straight across! Manual Solution: 1) Push lower Frictionless N. 2) Push upper Frictionless S onto it. 3) Push W Numbered Roll Stone E ×1. 4) Push other Numbered Roll Stone S ×2 past it. 5) Push Push Crate E ×1, N ×1, E ×5. 6) Stand on Frictionless stack; push Push Crate N ×3, W ×1 into gap. 7) Cast Invigorate and leap from just south of the Push Crate.',
      },
    ],
    chests: [
      { room: 'Abandoned Mines B2 — Delusions of Happiness (Iron Key)', lock: 'Unlocked', contents: 'Pirate’s Mate (Sabre Halberd [H] + Sarissa Grip [1]), Kris [D], Heater Shield [I|2] + Orion Gem, Swan Song, Vera Potion ×3, Grimoire Salamandre (Spark Fusion).' },
      { room: 'Abandoned Mines B2 — Hidden Resources', lock: 'Chest Key', contents: 'Eviscerator (Kudi [S] + Knuckle Guard [2]), Tower Shield [I|1] + Gnome Emerald Gem, Breastplate [I], Fusskampf [H], Trinity Gem, Saint’s Nostrum ×3, Grimoire Mollesse (Restoration).' },
      { room: 'Abandoned Mines B2 — Acolyte’s Burial Vault', lock: 'Unlocked', contents: 'Affinity (Corcesca [H] + Spiculum Pole [0]), Framea Pole [2], Circle Shield [H|1] + Brainshield Gem, Gauntlet [H], Hellraiser Gem, Grimoire Vie (Surging Balm).' },
      { room: 'Abandoned Mines B2 — Suicidal Desires', lock: 'Unlocked', contents: 'Dog’s Nose (Footman’s Mace [H] + Sarissa Grip [1]), Target Bow [I], Barbut [S], Gnome Bracelet, Elixir of Queens, Vera Bulb ×3.' },
      { room: 'Limestone Quarry — Bonds of Friendship', lock: 'Unlocked', contents: 'Matador (Schiavona [H] + Counter Guard [1]), Cranequin [I], Side Ring [2], Brigandine [H], Rondanche [H], Lionhead, Snowfly Draught ×5, Grimoire Benir (Blessing).' },
      { room: 'Limestone Quarry — Stone and Sulfurous Fire', lock: 'Unlocked', contents: 'White Lady (Morning Star [H] + Runkasyle [2]), Balbriggan [B], Power Palm [3], Kite Shield [H|2], Silent Queen & Talos Feldspar Gems, Acolyte’s Nostrum ×3, Grimoire Egout (Drain Heart).' },
      { room: 'Limestone Quarry — Excavated Hollow', lock: 'Unlocked', contents: 'Angel Face (Balbriggan [H] + Heavy Grip [1]), Elephant [3] (best 3-slot Axe/Mace/Staff grip!), Casserole Shield [H|2], Missaglia [I], Beaded Anklet, Elixir of Queens, Grimoire Flamme (Flame Sphere).' },
      { room: 'Limestone Quarry — Drowned in Fleeting Joy (Silver Key Wing)', lock: 'Unlocked', contents: 'Falarica Bolt [1], Plate Glove [H], Elixir of Mages, Mana Potion ×5.' },
      { room: 'Limestone Quarry — Companions in Arms (Gold Key Return)', lock: 'Unlock Spell', contents: 'Death Sentence (Executioner [D] + Side Ring [2] + Balvus & Beowulf Gems), Spiral Pole [3], Casserole Shield [D|2] + Orlandu & Ogmius Gems, Close Helm [D], Plate Mail [D], Edgar’s Earrings, Grimoire Fleau (Curse).' },
    ],
    pickups: [
      { id: 'pk-07-quarry-rooms', name: 'Tearose Sigil, Spark Fusion, Surging Balm, Drain Heart, Elephant [3] & Curse (Gold Key)', location: 'Abandoned Mines B2 & Limestone Quarry', category: 'key' },
    ],
    bosses: [
      {
        name: 'Air Elemental & Earth Elemental',
        zoneAndClass: 'Mines B2 — The Miner’s End & Tomb of the Reborn · Phantom · 380 HP / 160 MP each',
        threats: 'Thunderburst Lv. 1 and Gaea Strike Lv. 1; Earth Elemental keeps running away while the 3-minute clock ticks!',
        strategy: [
          'Air Elemental: Put Djinn Amber and Sylphid Topaz in your shield, wear Sylphid Ring with Windbreak, cast Soil Fusion on a Blunt weapon, and chain its Body. Drops Thunderburst.',
          'Earth Elemental (fast timer win): Equip a Staff with Djinn Amber, wear Gnome Bracelet and Terra Ward, and cast Thunderburst Lv. 1 aimed high on its chest to hit all 5 limbs at once! Drops Gaea Strike.',
        ],
      },
      {
        name: 'Sky Dragon & Water Elemental',
        zoneAndClass: 'Mines B2 Dining in Darkness (Dragon, 670 HP) & Quarry Dream of the Holy Land (Phantom, 400 HP)',
        threats: 'Thunder Breath (Sky Dragon) and Avalanche Lv. 1 (Water Elemental).',
        strategy: [
          'Sky Dragon: Equip a Piercing weapon with Dragonite, wear Sylphid Ring and Windbreak, cast Soil Fusion and Invigorate, stand right under its Head, and chain! Drops Tearose Sigil and Drain Mind.',
          'Water Elemental: Equip a Staff with Ifrit Carnelian or Salamander Rubies, cast Enlighten and Spark Fusion, and aim Flame Sphere at its armpits to hit all 5 limbs for a 1-cast win! Drops Avalanche.',
        ],
      },
      {
        name: 'Ogre Lord & Snow Dragon',
        zoneAndClass: 'Quarry Torture Without End (Beast, 565 HP) & Hall of the Wage-Paying (Dragon, 720 HP)',
        threats: 'Tornado, Clearance, and Surging Balm (Ogre Lord); Frost Breath (Snow Dragon — its Head is weak to Edged, not Piercing).',
        strategy: [
          'Ogre Lord: Equip a Piercing Fire weapon (Ifrit Carnelian and Salamander Rubies), cast Spark Fusion, Herakles, and Degenerate, and chain its Body. Drops Agales’ Chain.',
          'Snow Dragon: Use an Edged Fire weapon with Spark Fusion, Herakles, and Leadbones (put Marid Aquamarine in your shield), stand right under its Head, and chain! Drops Aqua Guard.',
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
      'Use the Tearose Sigil (from the Mines B2 Sky Dragon — not the Iron Key) in Iron Maiden B1 — The Cauldron to reach Spanish Tickler (Wyvern Knight for the Chest Key!), claim the Kalmia and Columbine Sigils plus all four B1 stat-wine chests, return to The Gallows for its second chest, and clear Temple of Kiltia for the Silver Key and Kali.',
    steps: [
      'Iron Maiden B1 Entry Tip: Entering The Cauldron from The Keep — The Soldier’s Bedding takes no key at all (the first-visit Wraith drops Mandrake Sigil and Exorcism). Unlock the south door inside The Cauldron with the Tearose Sigil (from Sky Dragon in Mines B2) to reach deeper B1.',
      'In Iron Maiden B1, defeat the Wraith and two Mummies in Starvation (Kalmia Sigil and Poison Mist), unlock the chests in The Wheel (Djinn Amber and Valens) and The Judas Cradle (Ifrit Carnelian and Prudens), and defeat Wyvern Knight in Spanish Tickler (525 HP, 150 INT, and a Piercing-weak Tail with only 16 Chain Evasion) to earn the Chest Key (Title #14 Hoard-Finder).',
      'Drop down Bootikens to Burial (defeat Iron Golem for the Columbine Sigil) and loot The Ducking Stool (Marid Aquamarine and Virtus). Then climb back out through Bootikens (7-step Magnetic puzzle), The Pear, The Branks (use the Chest Key for Dao Moonstone and Volare), and Wooden Horse.',
      'Before heading into Temple of Kiltia, spend a minute using your new Chest Key on The Warrior’s Rest (The Keep), Hidden Resources (Mines B2), and the Stock Sigil return to Wine Cellar — The Gallows (defeat Minotaur Zombie and open the locked Damascus Circle Shield chest — separate from your first-visit Pelta Shield chest!).',
      'Temple of Kiltia (8 rooms): Cross The Dark Coast (angled jump west, or warp from Quarry — Way Down), defeat Last Crusader in Hall of Prayer (end a chain with Dulling Impact to stop its stat spells and earn Clearance), solve the 14-step crate puzzle in Those who Drink the Dark, and defeat Minotaur Lord in The Chapel of Meschaunce (use Silver Edged Light on its Chest; repeat kills drop Hagane Hand of Light at ~3.1% (8/255)!) to loot the Silver Key.',
      'Right after getting the Silver Key, open the east door in Those who Drink the Dark to clear the 4-room Quarry Silver Key wing (Drowned in Fleeting Joy chest). Then solve the two puzzles in The Resentful Ones (a Faerie Wing skips Puzzle 1), unlock the Silver Key door, defeat Kali (check her 6-limb weakness chart below), and emerge at Plateia Lumitar.',
    ],
    roomRoute: [
      'Iron Maiden B1 (Enter from The Keep — The Soldier’s Bedding): The Cage (down) → The Cauldron [use Tearose Sigil on S door] → Wooden Horse [drop S] → Starvation [MINI-BOSS: Wraith + 2× Mummy → Kalmia Sigil + Poison Mist] → The Breast Ripper [E → The Wheel Chest #35 Unlock; W → The Branks Chest #38 once you have Chest Key] (S) → The Pear [drop E → The Judas Cradle Chest #36 Unlock; Cloudstone momentum jump W].',
      'Iron Maiden B1 Lower Loop: The Whirlygig (N) → Spanish Tickler [BOSS: Wyvern Knight → Chest Key] (E) → Heretic’s Fork (E) → The Chair of Spikes (E) → Blooding (S) → Bootikens [drop S] → Burial [BOSS: Iron Golem → Columbine Sigil] → Burning [Cloudstone; dodge Terra Thrust trap on landing] → Cleansing the Soul [N → The Garotte → Hanging Steel Key door for New Game+] (W) → The Ducking Stool [Chest #37].',
      'Iron Maiden B1 Exit Climb: Backtrack to Bootikens [7-step Blue Magnetic climb] → The Pear [stack 2 crates at NE corner -1 tile S, leap to Cloudstone, climb Roll Stone to pier] → The Breast Ripper [W → The Branks Chest #38 with Chest Key] (N) → Starvation (N) → Wooden Horse [Roll Stone + Crate climb] (N) → The Cauldron → The Cage → The Keep.',
      'Wine Cellar Return: Teleport to Blackmarket of Wines, use the Stock Sigil on the north door, defeat Minotaur Zombie in The Gallows, and use the Chest Key on the locked Damascus Circle Shield chest [Chest #39].',
      'Temple of Kiltia (Enter from Limestone Quarry — Tunnel of the Heartless): The Dark Coast [Save & Container; angled W jump] (N) → Hall of Prayer [MINI-BOSS: Last Crusader → Clearance] (E) → Those who Drink the Dark [14-step crate puzzle; E Silver Key door ↔ Quarry 4-room wing] (N) → The Chapel of Meschaunce [MINI-BOSS: Minotaur Lord; Chest #34 Silver Key].',
      'Temple of Kiltia Exit: Back to Hall of Prayer [now Water Elemental + Nightstalker] (W) → The Resentful Ones [2 puzzles; use Silver Key] → Those who Fear the Light [Air Elemental + 2× Gremlin; low-HP spawns Gremlins with Tabar [D]] (N) → Chamber of Reason [BOSS: Kali] (N) → Exit to City Center [Cloudstone to Town Center East — Plateia Lumitar].',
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
        solution: 'Puzzle 1 (or use a Faerie Wing straight off the Push Crate stack!): Push E Numbered Stone N ×2, W ×1; push other Stone N ×1, E ×1, S ×1; push Frictionless E, N, E (just N of Push Crates); shove top Push Crate onto Frictionless and jump. Puzzle 2 (Quick Skip: roll Numbered Stone N or E of Push Crates, push a Push Crate onto it, and jump to exit ledge; Full Solution: Stone N ×1, W ×3 → S Frictionless W → top Push Crate N ×1 → Stone N ×2 → N Frictionless W → lower Push Crate E ×1, N ×2, W ×1 → upper Push Crate N ×2 onto N Frictionless).',
      },
    ],
    chests: [
      { room: 'Temple of Kiltia — The Chapel of Meschaunce', lock: 'Unlocked', contents: 'Frost Maiden (Mjolnir [H] + Runkasyle [2]), Sonic Bullet [1], Ghost Hound, Cure Potion ×2, Mana Potion ×2, Silver Key.' },
      { room: 'Iron Maiden B1 — The Wheel', lock: 'Unlock Spell', contents: 'Bull Shot (Griever [H] + Bhuj Type [3]), Baselard [H], Djinn Amber Gem, Valens.' },
      { room: 'Iron Maiden B1 — The Judas Cradle', lock: 'Unlock Spell', contents: 'Sonora (Bastard Sword [H] + Power Palm [3]), Bullova [H], Ifrit Carnelian Gem, Prudens.' },
      { room: 'Iron Maiden B1 — The Ducking Stool', lock: 'Unlocked', contents: 'Red Viking (Khora [H] + Power Palm [3]), Pole Axe [H], Marid Aquamarine Gem, Virtus.' },
      { room: 'Iron Maiden B1 — The Branks', lock: 'Chest Key', contents: 'Balalaika (Double Blade [H] + Bhuj Type [3]), Bec de Corbin [H], Dao Moonstone Gem, Volare.' },
      { room: 'Wine Cellar — The Gallows (Stock Sigil Return)', lock: 'Chest Key', contents: 'Circle Shield [D|1] + Titan Malachite Gem, Cure Potion ×3, Vera Potion.' },
    ],
    pickups: [
      { id: 'pk-08-chest-key', name: 'Chest Key (#14 Hoard-Finder) & Silver Key', location: 'Iron Maiden B1 Spanish Tickler & Kiltia Chapel of Meschaunce', category: 'key' },
      { id: 'pk-08-exorcism', name: 'Kalmia & Columbine Sigils, Clearance & 4 Stat Wines', location: 'Iron Maiden B1 & Temple of Kiltia', category: 'sigil' },
    ],
    bosses: [
      {
        name: 'Minotaur Zombie (Stock Sigil Return)',
        zoneAndClass: 'Wine Cellar — The Gallows · Undead · 680 HP / 0 MP',
        threats: 'Giga Rush; high Chain Evasion on its limbs.',
        strategy: [
          'Equip an Edged weapon with Ifrit Carnelian and Salamander Ruby. Cast Prostasia and Herakles, slow the boss with Leadbones, and chain attacks on its Body.',
          'After the fight, use the Chest Key to claim the Damascus Circle Shield.',
        ],
      },
      {
        name: 'Wyvern Knight',
        zoneAndClass: 'Iron Maiden B1 — Spanish Tickler · Dragon · 525 HP / 0 MP · 150 INT',
        threats: 'Fire Breath; 150 INT resists spell damage; Body has 240 Chain Evasion.',
        strategy: [
          'Weapon-type weaknesses: the Tail is weakest to Piercing (-25 defense, tiny 16 Chain Evasion!), the Head is weak to Blunt (-5, 128 Chain Evasion), and the Neck/Body are weak to Edged (-5/-10, high 192–240 Chain Evasion).',
          'Equip a Piercing weapon with Braveheart and Ifrit Carnelian (or Physical gems), wear the Salamander Ring, cast Spark Fusion, Invigorate, and Degenerate or Leadbones, and circle behind to chain the Tail. Drops Chest Key (Title #14 Hoard-Finder).',
        ],
      },
      {
        name: 'Iron Golem',
        zoneAndClass: 'Iron Maiden B1 — Burial · Evil · 420 HP / 0 MP',
        threats: 'Granite Punch; very weak to Air (18) and Blunt (-20 on Chest).',
        strategy: [
          'Slot both Djinn Ambers into your Blunt weapon, cast Prostasia, Herakles, and Degenerate, and chain its Chest for 100+ opening hits. Drops Columbine Sigil.',
        ],
      },
      {
        name: 'Last Crusader & Minotaur Lord',
        zoneAndClass: 'Kiltia Hall of Prayer (Evil, 480 HP) & Chapel of Meschaunce (Beast, 540 HP)',
        threats: 'Last Crusader stacks Herakles, Prostasia, and Stun Cloud; Minotaur Lord hits hard with Giga Rush.',
        strategy: [
          'Last Crusader: Use a Physical Edged weapon (Titan Malachite, Talos Feldspar, and Braveheart), cast Degenerate, and end an early Arm chain with Dulling Impact to shut down its stat spells. Drops Grimoire Purifier (Clearance).',
          'Minotaur Lord: Weak to Light (15)! Equip Silver Edged (Sweet Death) with Braveheart, cast Herakles, Prostasia, and Leadbones, and chain its Chest. Repeat visits drop Hagane Hand of Light at ~3.1% (8/255).',
        ],
      },
      {
        name: 'Kali',
        zoneAndClass: 'Temple of Kiltia — Chamber of Reason · Human · 500 HP / 500 MP',
        threats: 'Caesar’s Thrust, Heaven’s Tear, Raven Eye, Tyrant’s Mace, Degenerate, and Tarnish.',
        strategy: [
          '6-Limb Weaknesses: R.Arm [Axe] Earth (Edged/Piercing) · R.Arm [Sword] Water (Blunt/Piercing) · L.Arm [Mace] Air (Blunt/Edged) · L.Arm [Spear] Fire (Edged/Piercing) · Head Light · Legs Water/Dark.',
          'Fastest first-playthrough win: slot both Djinn Ambers and Braveheart into your Edged weapon, cast Prostasia, Herakles, and Leadbones, and chain her L.Arm [Mace]!',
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
      'CRITICAL END-OF-RUN WIPE: ALL Misc. Items (Elixirs, Wines, Grimoires) in BOTH Inventory AND Container are DELETED when starting NG+! Consume every single Elixir, Stat Wine (Valens, Prudens, Virtus, Volare, Audentia), and unread Grimoire at L4 The Atrium before stepping onto the Roof!',
    summary:
      'Before entering the Cathedral, loot Gharmes Walk, The House Gilgitte, and Mines B1 Mining Regrets (White Cargo Damascus Voulge), and forge a high-INT Staff (like Sage’s Cane [H]) with full PP. Then clear all 32 interior Cathedral rooms (+2 Roof rooms in Stop 10 = 34), 9 bosses, 4 Sigils (Calla, Laurel, Acacia, Palm), 3 chests, and 4 puzzles.',
    steps: [
      'Pre-Cathedral Prep: Open Gharmes Walk (Chest Key) and The House Gilgitte north of Plateia Lumitar, then Teleport back to Mines B1 — The Dark Tunnel and open the Silver Key door at Everwant Passage to reach Mining Regrets for White Cargo (Damascus Voulge [D] — keep it for forging later!). Forge your highest-INT Staff at Junction Point or Metal Works and fill its PP for the four Elemental Daevas.',
      'B1 Boss Trio and Lifts: Head down from Into Holy Battle to Struggle for the Soul (watch for the Heal Trap). Defeat Marid in Order and Chaos (turns on The Victor’s Laurels lift), defeat Ifrit in Truth and Lies, and defeat Iron Crab in Sanity and Madness (turns on the Into Holy Battle lift up to L2 The Convent Room).',
      'L1 Flayed Confessional and L2 Broken Vows: Ride The Victor’s Laurels lift up to Cracked Pleasures, go west through Hieratic Recollections, and defeat Djinn in The Flayed Confessional (turns on the Poisoned Chapel Cloudstone; smash the corner crate and push the other east twice for the Fluted Armor/Glove chest). Take the northwest lift in Cracked Pleasures through Free from Base Desires and Abasement from Above (west ledge) to defeat Flame Dragon in The Hall of Broken Vows (Blunt Water to its Head for the Calla Sigil).',
      'L2 Lever and Hidden L1 Cloudstone Chest: Go north to Light and Dark Wage War and follow the outer ledges around to pull the northwest lever (unlocks the upper Heretics’ Story door). Continue north to An Arrow into Darkness (solve the Frictionless block puzzle for Fluted Leggings/Glove), then ride the Cloudstone DOWN to L1 Where Darkness Spreads (13-step bridge puzzle for Oval Shield [H|2] and Morlock Jet — leave the east-wall Frictionless cube untouched so you can jump back onto the Cloudstone!).',
      'Monk’s Leap, Maelstrom, and Arch Dragon: From Hall of Broken Vows go west to He Screams for Mercy. Jump south along the colonnade through The Acolyte’s Weakness down to L1 Monk’s Leap and defeat the Lich for the Laurel Sigil and Explosion. Climb back up, loop counter-clockwise north to Maelstrom of Malice (keep Magic Ward up against Lich Lord to turn on the upper Heretics’ Story Cloudstone), then return via Order and Chaos, An Offering of Souls, and Sin and Punishment (Save Circle; beware Curse and Eruption traps) to The Poisoned Chapel (Laurel Sigil) and defeat Arch Dragon in A Light in the Dark (Light affinity — bring Morlock Jets and Shadow Guard for the Acacia Sigil!).',
      'Convent Room, Dao, Nightmare, and L4 Atrium: Ride the Into Holy Battle lift to L2 The Convent Room (easy-to-miss 100% Map room!), cross Abasement from Above (use a Faerie Wing to jump west around the pillars), and take the Free from Base Desires lift up to L3 The Wine-Lecher’s Fall and lower The Heretics’ Story (use Fixate on the Cloudstones, ride the third Cloudstone’s momentum across, and use the Calla Sigil) to defeat Dao in Hopes of the Idealist for the Palm Sigil. Return to Hall of Broken Vows south (Acacia Sigil), solve The Melodics of Madness (Palm Sigil), defeat Nightmare in What Ails You, Kills You, and ride up through Despair of the Fallen, upper The Heretics’ Story, and Where the Soul Rots to L4 The Atrium (check for 99% = 359/361 Map on a 100% run, and use every Elixir and Stat Wine plus read every unread Grimoire before going up to the Roof!).',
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
        zoneAndClass: 'Order & Chaos · Truth & Lies · Flayed Confessional · Hopes of the Idealist · Phantom · 500 HP / 180 MP each',
        threats: 'Lv. 3 area Warlock spells (Avalanche, Flame Sphere, Thunderburst, Gaea Strike) and heavy single-target spells.',
        strategy: [
          'Equip your highest-INT Staff + Hellraiser + opposite-element gems, cast Enlighten, and cast multi-part area magic: Marid → Flame Sphere Lv. 2 (Ifrit Carnelian + Salamander Ruby); Ifrit → Avalanche Lv. 2 (Marid Aquamarine + Undine Jasper); Djinn → Gaea Strike Lv. 1 column (Dao Moonstone + Gnome Emerald); Dao → Thunderburst Lv. 2 (2× Djinn Amber; Dao flees, so finish with melee or an Air Break Art if it survives).',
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
        threats: 'Radial Surge Lv. 3, Curse, and Drain Mind; teleports frequently.',
        strategy: [
          'Keep Magic Ward active at all times (set Gain Magic if you run low on MP) and chain hits on its Arms (low 32 Chain Evasion) with a Light or Physical weapon. Turns on the upper Heretics’ Story Cloudstone!',
        ],
      },
      {
        name: 'Arch Dragon',
        zoneAndClass: 'L1 A Light in the Dark · Dragon · 790 HP / 0 MP',
        threats: 'Divine Breath (Light area attack that drains BOTH HP and MP! Spawns far away so it often fires once before you close in).',
        strategy: [
          'Rare LIGHT-affinity Dragon! Equip Edged Dark weapon (2× Morlock Jet + Braveheart), Angel Pearl + Dragonite on shield, Shadow Guard Defense; cast Prostasia + Herakles before closing under its Head (blocks further Divine Breath) and chain Head. Drops Acacia Sigil!',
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
      'Pre-Roof Setup (L4 The Atrium): Slot two Djinn Ambers and Braveheart into your strongest Edged/Evil weapon — both forms strongly resist Light (80–90) and Dark (80–90). Put Nightkiller and Demonia (or two Demonias and Dark Queen) into a one-handed shield, equip Agales’ Chain, and set Ward, Shadow Guard, and Demonscale on Defense.',
      'Form 1 (Dome — Evil, 540 HP / 90 MP): Cast Luft Fusion, Herakles, and Magic Ward (blocks Dispel and Stun Cloud; use Gain Magic if your MP runs dry) and chain hits on the Body (lowest Chain Evasion at 96). Watch out for Last Ascension when his HP gets low.',
      'Form 2 (Paling — Evil, 666 HP / 666 MP): Stand near the center and rotate the camera until he flashes red (he slows down right before attacking). Keep Magic Ward active against Apocalypse, Judgment, and Curse, land long chains on his Body or Chest (low 32 Chain Evasion — avoid the Arms at 128 Chain Evasion), and use a Vera item to drop your RISK afterward.',
      'How to Beat Bloody Sin (Combo Light + Dark): Either block it with Shadow Guard or Demonscale right as the camera zooms in close on Ashley’s face, OR tap L2 to step forward frame by frame while the camera looks straight down and fire a one-handed long-range Break Art right as he flies over Ashley to cancel Bloody Sin completely. Never try this with a Crossbow — two-handed weapons remove your shield!',
      'Save your Clear Game Data after the credits to start New Game+: your Stats, Equipment, Container gear and gems, learned Magic, Break Arts, Battle Abilities, Titles, and Score all carry over, while Keys, Sigils, Map/Chest progress, and ALL Misc. Items reset.',
    ],
    roomRoute: [
      'Great Cathedral L4 — The Atrium (ascend stairs) → Dome [Room #360 · Final Boss Form 1] → Paling [Room #361 · Final Boss Form 2 → Save Clear Game Data].',
    ],
    pickups: [
      { id: 'pk-10-rood-inverse', name: 'Clear Game Data → Automatic Rood Inverse (Blood-Sin) Active!', location: 'Great Cathedral Roof Clear', category: 'key' },
    ],
    boss: {
      name: '[[SPOILER:Final Boss|Romeo Guildenstern → Dark Angel]]',
      zoneAndClass: 'Dome (540 HP / 90 MP) & Paling (666 HP / 666 MP) · Class: Evil',
      threats: 'Form 1: Dispel, Stun Cloud, Tarnish, and Last Ascension. Form 2: Apocalypse, Judgment, Curse, Fire Storm, Acid Flow, Thunderbolt, and Bloody Sin (a combo Light + Dark area attack).',
      strategy: [
        'Form 1: Cast Luft Fusion, Herakles, and Magic Ward (do not use Light or Dark weapons — he has 80–90 resistance), and chain hits on his Body.',
        'Form 2: Keep Magic Ward active and chain his Chest or Body (32 Chain Evasion; avoid the Arms at 128 Chain Evasion) with Heavy Shot, Temper, or Raging Ache whenever he flashes red.',
        'Bloody Sin hits with both Light and Dark: guard with Shadow Guard or Demonscale plus Nightkiller and Demonia shield gems (press right as the camera zooms on Ashley’s face), OR tap L2 to step forward frame by frame and fire a one-handed long-range Break Art as he passes overhead to cancel it (never use a Crossbow — you need your shield if it lands!).',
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
    newMechanics: [
      {
        name: 'New Game+, Rood Inverse & Godhands',
        explanation:
          'Loading your Clear Game save starts New Game+ with your stats, gear, spells, Break Arts, and Battle Abilities intact and automatically activates the Rood Inverse seal to open four hidden doors across Leá Monde. One of those doors leads to Godhands — the only workshop that mixes all seven materials to forge Damascus blades and armor from lower metals.',
      },
    ],
    summary:
      'In New Game+ (once you reclaim the Iron Key and Silver Key), use the automatic Rood Inverse on Glacialdra Kirk Ruins, Crossroads of Rest, and Bite the Master’s Wounds to clear Escapeway (8 rooms), claim the Gold Key (Title #13), and unlock Workshop #6: Godhands (all 7 materials!).',
    steps: [
      'New Game+ Prerequisite: Keys and Sigils reset at the start of New Game+, so play through Cycle 2 until you re-earn the Iron Key (Undercity East) and Silver Key (Temple of Kiltia). You can peek past Glacialdra Kirk Ruins early, but Escapeway and the Gold Key need both keys.',
      'Rood Inverse Door #1 (Town Center West — Glacialdra Kirk Ruins west gate): Head down into northwest Undercity West through Path to the Greengrocer (Lich) to Crossroads of Rest (Lich Lord; watch for the Gust Trap by the lamppost).',
      'Rood Inverse Door #2 (Crossroads of Rest east door): Clear Corner of the Wretched (Lich and two Dark Skeletons) and Beggars of the Mouthharp (Dullahan), then unlock the south Silver Key door into Sewer of Ravenous Rats so every room counts for 100% map.',
      'From Crossroads of Rest, take the south Iron Key door through Path of the Children into Escapeway — Shelter from the Quake (8 rooms). Clear Fear and Loathing (Ifrit and Marid together — drops Flame Sphere and Avalanche), dodge the Poison trap in Blood and the Beast, and cast Unlock in Where Body and Soul Part for the Bellini [S] Double Blade.',
      'Return to Shelter from the Quake and open the east Silver Key door through Movement of Fear, Facing Your Illusions (Diablos trap), The Darkness Drinks, and Where Flood Waters Ran to reach the far ledge of The Crumbling Market. The chest is surrounded by traps, so jump straight onto the Gust Trap in front of it (traps cannot KO you!) and grab the Gold Key (Title #13 Bearer of the New World).',
      'Gold Key Loot & Godhands: Return to Shelter from the Quake and open the west Gold Key door to Buried Alive for White Rose (Damascus Bec de Corbin [D]), Radial Surge, and Meteor. Then either warp to The Crumbling Market and go east to Tears from Empty Sockets (south Gold Key door to The Body Fragile Yields) OR go from Sinner’s Corner through Corner of Prayers (east Gold Key door) to reach Salvation for the Mother (Poison trap by the lamppost). Push east through Bite the Master’s Wounds (two Deaths — keep Magic Ward up or sprint straight through) and open Rood Inverse Door #4 on the north side to unlock Workshop #6: Godhands!',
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
        threats: 'Dual Lv. 3 Fire and Water area spells (Flame Sphere Lv. 3 + Avalanche Lv. 3).',
        strategy: [
          'Cast Enlighten and hit Ifrit with Avalanche Lv. 2 (44 MP) and Marid with Flame Sphere Lv. 2 (44 MP) — 88 MP clears both immediately (or slot Gain Magic and use a Mana Root between casts).',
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
      '100% Map Treasureless Connectors Check: Confirm you walked (a) Undercity West — Corner of Prayers (north stairs) through Hope Obstructed and Abandoned Mines B2 Work, Then Die (one-way drop into Bandits’ Hollow); (b) Undercity West — The Sunless Way (east) through Hall of Poverty, The Washing-Woman’s Way (Silver Key), and Nameless Dark Oblivion to Sinner’s Corner; and (c) Limestone Quarry’s West Loop (Atone for Eternity through The Rotten Core) plus the 4-room Auction Block Silver Key wing!',
    ],
    roomRoute: [
      'Snowfly Forest East (3 rooms): City Walls East — Train and Grow Strong [S Rood Inverse door] → Steady the Boar-Spears (S) → The Boar’s Revenge (S) → Nature’s Womb [MINI-BOSS: Damascus Crab → Platinum Key; Chest #46; exit S warps to N end of Boar’s Revenge for quick exit].',
      'Limestone Quarry Gold Key Wing: Warp to The Auction Block (E) → The Timely Dew of Sleep [E Gold Key door] → Companions in Arms [Fire Elemental; Chest #33 Unlock → Curse].',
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
      '100% MAP TRAP IN IRON MAIDEN B2: A Paling hides the map until B3, and taking the fastest shortcut from The Strappado (E → E → N) skips 7 maze rooms (plus 2 side chest rooms off The Spider)! Do NOT rotate the camera (keep South at the top of the screen) and follow the full 100% loop from The Strappado: W → W → S → E → N → N → W → S → W!',
    summary:
      'Use Steel Key (Hanging) and Platinum Key (Impalement) in Iron Maiden B1 to defeat Wyvern Queen (15 INT!) in one hit, clear all 4 B2 bosses, loot BOTH B2 Hagane Hoplite chests off The Spider (Lead Sprinkler and Squassation), and walk the complete 22-room warping loop.',
    steps: [
      'Iron Maiden B1 Deep: Reach Cleansing the Soul → N to The Garotte → W to Hanging → use Steel Key on S door → drop through Impalement (ignore blocks) → use Platinum Key on bottom S door → Knotting: defeat Wyvern Queen (15 INT!) in one hit with Explosion Lv. 4 (or any high-level area Warlock spell) for Anemone Sigil!',
      'Iron Maiden B2 Orientation & HP Rule: Stay at 150 HP or higher on your first map sweep (entering 9 B2 rooms at 149 HP or less spawns Dark/Last Crusaders — saved for Stop 14!) and do NOT rotate the camera (keep South at top!). Keep Magic Ward up around Shriekers (they cast Banish!).',
      'B2 Straight Spine (Rooms 1–10): Head straight S from The Eunics’ Lot through Ordeal by Fire (Dark Dragon → Verbena Sigil), The Oven at Neisse, Pressing (Ravana → Schirra Sigil + #07), The Mind Burns (Freeze & Gust traps!), The Rack, The Saw (Dragon Zombie → Marigold Sigil + #08), The Cold’s Bridle (Curse, Death Vapor & Poison traps!), The Shin-Vice (Death + Ogre Zombie → Azalea Sigil + #09), to The Spider.',
      'B2 Hoplite Chest Detours off The Spider (BEFORE heading S!): Go E to Lead Sprinkler (Paralysis Panel right in front of chest — cure with Restoration! → Hoplite Helm [H]) and W to Squassation (Poison + Terra Thrust traps! → Hoplite Shield [H]!).',
      'Full 22-Room Warping Loop from The Strappado (do NOT take South from Dragging or Tormentum Insomniae — both warp you back to The Rack!): From The Spider go S → The Strappado → W (Thumbscrews) → W (Pendulum, Curse trap) → S (Dragging, Curse trap) → E (Strangulation) → N (Tablillas) → N (Ordeal by Water) → W (Tongue Slicer, Curse trap) → S (Brank) → W (Tormentum Insomniae) → N to Iron Maiden B3!',
    ],
    roomRoute: [
      'Iron Maiden B1 Deep: Cleansing the Soul (N) → The Garotte (W) → Hanging [Steel Key S] → Impalement [drop down; Platinum Key S] → Knotting [MINI-BOSS: Wyvern Queen → Anemone Sigil] (S to B2).',
      'Iron Maiden B2 Spine (Rooms 1–12): 1. The Eunics’ Lot (S) → 2. Ordeal by Fire [Dark Dragon → Verbena] (S) → 3. The Oven at Neisse (S) → 4. Pressing [Ravana → Schirra] (S) → 5. The Mind Burns [Freeze/Gust traps] (S) → 6. The Rack (S) → 7. The Saw [Dragon Zombie → Marigold] (S) → 8. The Cold’s Bridle [Curse/Death Vapor/Poison traps] (S) → 9. The Shin-Vice [Death + Ogre Zombie → Azalea] (S) → 10. The Spider → E: 11. Lead Sprinkler [Paralysis trap, Chest #49 Hoplite Helm [H]] → back W → W: 12. Squassation [Poison/Terra Thrust traps, Chest #50 Hoplite Shield [H]] → back E → S.',
      'Iron Maiden B2 100% Warping Loop (Rooms 13–22, NEVER rotate camera!): 13. The Strappado (W) → 14. Thumbscrews [enter E, exit W] → 15. Pendulum [enter E, Curse trap, exit S] → 16. Dragging [enter N, Curse trap — avoid S!, exit E] → 17. Strangulation [enter W, exit N] → 18. Tablillas [enter S, exit N] → 19. Ordeal by Water [enter S, exit W] → 20. Tongue Slicer [enter E, Curse trap, exit S] → 21. Brank [enter N, exit W] → 22. Tormentum Insomniae [enter E — avoid S!, exit N to B3 The Iron Maiden!].',
      'Quick B2 Shortcuts (Repeat Runs Only): Fastest 3-move path (skips 7 rooms): The Strappado (E) → Tablillas (E) → Tormentum Insomniae (N to B3). Alternate 4-move path (skips 6 rooms): The Strappado (S) → Tongue Slicer (S) → Brank (W) → Tormentum Insomniae (N to B3).',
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
        name: 'Wyvern Queen (15 INT Weakness!)',
        zoneAndClass: 'Iron Maiden B1 — Knotting · Dragon · 700 HP / 0 MP · 15 INT!',
        threats: 'Fire Breath, strong Elemental defenses, and high AGL — completely undone by her tiny 15 INT stat!',
        strategy: [
          'Equip your Staff with Hellraiser and Polaris or Physical gems, cast Enlighten, and cast Explosion Lv. 4 (Physical area spell) for a single-hit win!',
          'Drops Anemone Sigil and Elixir of Sages.',
        ],
      },
      {
        name: 'Dark Dragon & Dragon Zombie',
        zoneAndClass: 'B2 Ordeal by Fire (Dragon, 850 HP) & The Saw (Undead, 500 HP)',
        threats: 'Poison Breath / Rot Breath, Tail Attack (Dragon Zombie’s Tail Attack is untitled Normal attack; immune to Curse!).',
        strategy: [
          'Identical setup for both: Piercing + Light weapon (Soul Kiss or Rhomphaia with Angel Pearls), Prostasia + Herakles (+ Curse on Dark Dragon only), hug underneath Head and chain! Drops Verbena & Marigold Sigils + Title #08.',
        ],
      },
      {
        name: 'Ravana',
        zoneAndClass: 'B2 Pressing · Human · 750 HP / 750 MP',
        threats: 'Caesar’s Thrust, Heaven’s Tear, Tyrant’s Mace, Raven Eye, Leadbones, Surging Balm.',
        strategy: [
          'Same 6-limb weakness table as Kali: R.Arm [Axe] Earth (Edged/Piercing) · R.Arm [Sword] Water (Blunt/Piercing) · L.Arm [Mace] Air (Blunt/Edged) · L.Arm [Spear] Fire (Edged/Piercing) · Head Light · Legs Water/Dark.',
          'Match your highest-STR weapon + matching affinity gems (for example, Blunt + 2× Marid Aquamarine vs Sword Arm, or Edged + 2× Djinn Amber vs Mace Arm), cast Prostasia + Herakles + Leadbones, and focus down that limb! Drops Schirra Sigil + Title #07.',
        ],
      },
      {
        name: 'Death & Ogre Zombie',
        zoneAndClass: 'B2 The Shin-Vice · Evil (350 HP / 500 MP) & Undead (620 HP / 120 MP)',
        threats: 'Death is immune to magic, teleports, and casts Acid Flow, Fire Storm, Gravity, and Thunderbolt.',
        strategy: [
          'Keep Magic Ward active at all times — it completely shuts down Death’s spells.',
          'In B2, drop Ogre Zombie first with Piercing Fire (two Ifrit Carnelians, Spark Fusion, and Herakles) aimed at its Body (32 Chain Evasion, whereas its limbs have 192–255 Chain Evasion!).',
          'Then switch to Dark/Physical (Morlock Jets — Death is weak to Dark [32] and resists Light [100]) and chain Death’s Body (only 8 Chain Evasion!). Drops Azalea Sigil and Title #09.',
        ],
      },
    ],
    storyModeEssential: false,
  },
  {
    id: 'wt-14-holy-win-farm',
    order: 14,
    phaseId: 'iron-maiden',
    phaseLabel: 'NG+ Iron Maiden B2 · 149 HP or Less Spawns',
    zoneBadge: 'All 9 Low-HP Iron Maiden B2 Crusader Rooms (149 HP or less)',
    title: 'Low-HP Farming (149 HP or Less) — Holy Win ~1.2% (3/255), Arturos Gem & All 8 Rhomphaia Rooms',
    summary:
      'Enter ANY of the 9 specific Iron Maiden B2 rooms with 149 HP or less to swap the usual enemies for Dark Crusaders (8 rooms dropping Rhomphaias and Spiral Hilts) and the Last Crusader in Tormentum Insomniae (dropping Excalibur — Damascus Holy Win + Arturos Gem — at ~1.2% (3/255)!).',
    steps: [
      'Low-HP Setup (149 HP or less): Once you clear the B3 boss, enter B2 from The Keep via Iron Maiden B3 (Judgement → The Iron Maiden → Tormentum Insomniae) for a fast one-door reset right next to a Save Circle. Lower your HP to 149 or less with Break Arts or Crimson Pain, and keep your weapon drawn in Battle Mode while walking so your HP does not regenerate back above 149.',
      'Excalibur — Damascus Holy Win + Arturos Gem in Tormentum Insomniae at ~1.2% (3/255): Last Crusader (400 HP) carries Excalibur (Damascus Holy Win with 43 STR [35 base + 8 Damascus], Spiral Hilt [3], Arturos Gem [+8 STR, +15 INT, +8 AGL, +30 all 6 Classes and 7 Elements], and Berial Blackpearl [+30 Dark]). Step through the north door to B3 The Iron Maiden and back for quick resets.',
      'Damascus Rhomphaia Rooms (149 HP or less): Farm Dark Crusader (540 HP) in The Mind Burns for "Pinaka" (Damascus Rhomphaia + Power Palm [3] + Galerian + Titan Malachite) at ~3.9% (10/255), or in The Spider for "Ascalon" (Damascus Rhomphaia + Murderer’s Hilt [2] + Gervin + Dao Moonstone) at ~3.1% (8/255).',
      'Spiral Hilt [3] Rhomphaia Rooms (149 HP or less): Both Tablillas ("Isolde": Hagane Rhomphaia + Spiral Hilt [3] + Tertia + Marid Aquamarine at ~2.0% (5/255)) and Brank ("Dainslaif": Silver Rhomphaia + Spiral Hilt [3] + Lancer + Seraphim Diamond at ~2.0% (5/255)) sit right next to Tormentum Insomniae.',
      'Remaining 4 Low-HP B2 Dark Crusader Rooms (149 HP or less): The Eunics’ Lot ("Brionac" [H] + Power Palm at ~5.1% (13/255)), The Oven at Neisse ("Mjolnir" [S] + Power Palm at ~5.1% (13/255)), The Rack ("Sarnga" [H] + Murderer’s Hilt at ~3.9% (10/255)), and The Cold’s Bridle ("Izanagi" [S] + Murderer’s Hilt at ~3.1% (8/255)).',
      'Fast Crusader Win Setup: Your HP only needs to be 149 or less when crossing the doorway (you can heal inside if you want). Cast Prostasia and Herakles, apply Degenerate or Curse, and chain a Piercing/Physical weapon onto Dark Crusaders’ Legs (32 Chain Evasion) or Last Crusader’s Arms — end an early chain with Dulling Impact to stop them from raising their stats.',
    ],
    roomRoute: [
      '1. The Eunics’ Lot (149 HP or less): Dark Crusader → "Brionac" — Rhomphaia [H] + Power Palm [3] + Polaris + Sigguld at ~5.1% (13/255).',
      '2. The Oven at Neisse (149 HP or less): Dark Crusader → "Mjolnir" — Rhomphaia [S] + Power Palm [3] + Basivalen + Altema at ~5.1% (13/255).',
      '3. The Mind Burns (149 HP or less): Dark Crusader → "Pinaka" — Rhomphaia [D] + Power Palm [3] + Galerian + Titan Malachite at ~3.9% (10/255), best Damascus Rhomphaia odds!',
      '4. The Rack (149 HP or less): Dark Crusader → "Sarnga" — Rhomphaia [H] + Murderer’s Hilt [2] + Vedivier + Djinn Amber at ~3.9% (10/255).',
      '5. The Cold’s Bridle (149 HP or less): Dark Crusader → "Izanagi" — Rhomphaia [S] + Murderer’s Hilt [2] + Berion + Ifrit Carnelian at ~3.1% (8/255).',
      '6. The Spider (149 HP or less): Dark Crusader → "Ascalon" — Rhomphaia [D] + Murderer’s Hilt [2] + Gervin + Dao Moonstone at ~3.1% (8/255).',
      '7. Tablillas (149 HP or less): Dark Crusader → "Isolde" — Rhomphaia [H] + Spiral Hilt [3] + Tertia + Marid Aquamarine at ~2.0% (5/255).',
      '8. Brank (149 HP or less): Dark Crusader → "Dainslaif" — Rhomphaia [S] + Spiral Hilt [3] + Lancer + Seraphim Diamond at ~2.0% (5/255).',
      '9. Tormentum Insomniae (149 HP or less): Last Crusader → "Excalibur" — Holy Win [D] + Spiral Hilt [3] + Arturos Gem + Berial Blackpearl at ~1.2% (3/255); step through the north door to B3 The Iron Maiden to reset!',
    ],
    pickups: [
      { id: 'pk-14-holy-win', name: 'Excalibur — Damascus Holy Win + Spiral Hilt [3] + Arturos Gem at ~1.2% (3/255)', location: 'Iron Maiden B2 — Tormentum Insomniae (149 HP or less)', category: 'gear' },
      { id: 'pk-14-rhomphaia', name: 'All 8 Dark Crusader Rhomphaias — Pinaka ~3.9% (10/255) · Ascalon ~3.1% (8/255) · Spiral Hilt drops ~2.0% (5/255)', location: 'Iron Maiden B2 (8 Rooms, 149 HP or less)', category: 'gear' },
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
      'Defeat the 999-HP B3 Superboss for the Tigertail Sigil and Title #10, then open the final two Hagane Hoplite chests in Saint Elmo’s Belt and Dunking the Witch (unlocking Title #03 Treasure Hunter if you opened all 50 earlier chests!) before exiting straight back to The Keep.',
    steps: [
      'Defeat [[SPOILER:the B3 Superboss|Asura]] (Human, 999 HP / 999 MP) in The Iron Maiden: equip your Staff with Hellraiser and two Marid Aquamarines, cast Enlighten, Frost Fusion, and Leadbones, and cast Avalanche Lv. 2 or Lv. 4 (Water hits both her Sword Arm and Legs for weakness), refilling MP with Mana items.',
      'Smart Boss Trick: [[SPOILER:The B3 Superboss|Asura]] prioritizes Surging Balm over attack spells — hitting her with Leadbones or attack spells cancels Surging Balm and traps her into trying to recast it! Wounding her Legs also cuts her movement speed in half.',
      'Claim the Tigertail Sigil (unlocks the 8th and final Keep Time Trial) and Title #10. Walk north to Judgement and clear BOTH side rooms (each has a Lich Lord — keep Magic Ward up!) before taking the north exit back to The Keep — The Soldier’s Bedding.',
      'Hoplite Armor Note: The two Iron Maiden B3 chests (Saint Elmo’s Belt and Dunking the Witch) contain HAGANE [H] Hoplite Leggings, Armor, and Gloves — while Hoplite Helm [H] and Hoplite Shield [H] are back in B2 (Lead Sprinkler and Squassation). Full 6-piece Leather Hoplite Armor (including both Left and Right Arm gloves) plus a Wood Hoplite Shield beats Damascus Dread by +29 INT for Magic Defense (+25 INT if counting only 1 glove). Because Leather has zero cross-slot dominance against metals, Leather Hoplite Armor must be forged strictly from Leather + Leather combinations, and Wood Hoplite Shield strictly from Wood + Wood shields.',
    ],
    roomRoute: [
      '1. The Iron Maiden [BOSS: [[SPOILER:B3 Superboss|Asura]] → Tigertail Sigil + Title #10] (N) → 2. Judgement → W: 3. Saint Elmo’s Belt [Lich Lord; Chest #51] → back E → E: 4. Dunking the Witch [Lich Lord; Chest #52 — Treasure Hunter Title #03] → back W → Judgement (N exits directly to The Keep — The Soldier’s Bedding).',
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
      threats: 'Apocalypse, Judgment (Light area attack — keep Magic Ward up!), Curse, and Surging Balm; 50% Chain Evasion (128) on every limb.',
      strategy: [
        '6-Limb Weaknesses: R.Arm [Axe] Earth (Edged/Piercing) · R.Arm [Sword] Water (Blunt/Piercing) · L.Arm [Mace] Air (Blunt/Edged) · L.Arm [Spear] Fire (Edged/Piercing) · Head Light · Legs Water/Dark.',
        'Cast Enlighten, Frost Fusion, and Leadbones (Leadbones cancels Surging Balm and keeps her stuck trying to recast it), then cast Avalanche Lv. 2 (44 MP, high accuracy) or Lv. 4 (60 MP, higher damage) to hit both her Water-weak Sword Arm and Legs.',
      ],
    },
    storyModeEssential: false,
  },
  {
    id: 'wt-16-time-trials-gmb',
    order: 16,
    phaseId: 'ngplus-rood',
    phaseLabel: 'NG+ Summit · Keep Time Trials & Grand Master Breaker',
    zoneBadge: 'The Keep (8 Time Attack Doors) → 361/361 & 52/52 Finale',
    title: 'All 8 Keep Time Trials, Marlene’s Ring ~3.1% (8/255) & 100% Cycle Finish',
    warningNote:
      'NORTH AMERICAN VERSION QUIRK vs. RETROACHIEVEMENTS: In the North American PS1 version, Title #11 (Conqueror of Time) unlocks on ANY clear of all 8 trials, whereas RetroAchievements requires "Excellent!!" (under 30.00 seconds) on all 8! Also remember: defeat the final boss at 359/361 (99%) and 52/52 chests to unlock Titles #03 and #04!',
    summary:
      'Clear all 8 Keep Time Attack doors (under 30.00s for Excellent!!), use the Azalea Death-lure and Tigertail Avalanche tactics to farm Marlene’s Ring at ~3.1% (8/255), verify 359/361 rooms and 52/52 chests at L4 The Atrium, and beat the Cathedral Roof for 100%!',
    steps: [
      'A Storm of Arrows (North / South): Kalmia opens Minotaur (278 HP; use Edged Fire on its Head; drops Iron Hand of Light [I] at ~5.1% (13/255)), and Columbine opens Dragon (480 HP; use Piercing elemental hits on its Head).',
      'Urge the Boy On (North / South): Anemone opens Earth Dragon (510 HP; Piercing Air to Head), and Verbena opens Snow Dragon (720 HP; Edged Fire to Head).',
      'A Taste of the Spoils (North / South): Schirra opens Damascus Golem (560 HP; Blunt Air to Body), and Marigold opens Damascus Crab (500 HP; Blunt Fire to Body).',
      'Wiping Blood from Blades — Azalea (Powered-Up Death & Ogre Zombie): Both bosses wear accessories that boost their stats. Reverse your B2 order: slot Morlock Jets on your strongest weapon, cast Prostasia, Herakles, and Magic Ward, jog briefly toward Ogre Zombie then back to the start so Death warps beside you, chain Death’s Body (only 8 Chain Evasion!) first, and then finish Ogre Zombie. Rare drops: Morgan’s Nails at ~3.1% (8/255), Damascus Bishop’s Crosier at ~5.1% (13/255), Nimje Coif at ~3.1% (8/255), and Damascus Bastard Sword + Spiral Hilt [3] at ~5.1% (13/255).',
      'Wiping Blood from Blades — Tigertail (Powered-Up [[SPOILER:B3 Superboss|Asura]], the toughest fight in Vagrant Story — wears Marlene’s Ring for +20 STR and +25 to all Classes and Elements, reaching 407 physical Defense): Equip your Staff with Marid Aquamarines, cast Enlighten and Frost Fusion (22 MP), then use a Mana Root to refill MP. If your Max MP is 88 or higher, cast Avalanche Lv. 2 (44 MP) twice; if below 88 MP, cast Avalanche Lv. 4 (60 MP) plus Mana items. Low-INT backup: Aqua Blast, Lightning Bolt, or Lv. 3 Double Fang (Dagger) / Swallow Slash (Great Sword) Break Arts. Drops Marlene’s Ring at ~3.1% (8/255)!',
      '100% Run & Grand Master Breaker Finale: Check that you have 52/52 chests and 99% Map (359/361) at Great Cathedral L4 The Atrium, use every remaining Elixir and Stat Wine and read every unread Grimoire, and clear Dome and Paling to hit 361/361 (100% Map → Title #04)! For Rank 16 Grand Master Breaker (100,000,000 Score + ALL 16 of Titles #01–#16), build an unbroken streak on the Dragon Dummy (The Boy’s Training Room) or Keep Time Trial Dragons using one Great Sword, Great Axe, or Heavy Mace — no magic, items, weapon swaps, Break Arts, or enemy hits!',
    ],
    roomRoute: [
      'The Keep West → East: A Storm of Arrows [N Kalmia: Minotaur · S Columbine: Dragon] → Urge the Boy On [N Anemone: Earth Dragon · S Verbena: Snow Dragon] → A Taste of the Spoils [N Schirra: Damascus Golem · S Marigold: Damascus Crab] → Wiping Blood from Blades [N Azalea: Powered-Up Death & Ogre Zombie · S Tigertail: Powered-Up [[SPOILER:B3 Superboss|Asura]]] → Save at The Warrior’s Rest → Teleport to Great Cathedral L4 The Atrium → Dome & Paling!',
    ],
    pickups: [
      { id: 'pk-16-marlene-ring', name: 'Marlene’s Ring ~3.1% (8/255), Morgan’s Nails, Nimje Coif & All 8 Keep Time Trials (<30.00s)', location: 'The Keep — Wiping Blood from Blades', category: 'boss' },
    ],
    bosses: [
      {
        name: 'Time Trial: Powered-Up Death & Ogre Zombie (Azalea Sigil)',
        zoneAndClass: 'The Keep — Wiping Blood from Blades (N) · Evil (350 HP) & Undead (620 HP)',
        threats: 'Equipped accessories raise Defense and Elemental resistance; Death casts Acid Flow, Fire Storm, Gravity, and Thunderbolt.',
        strategy: [
          'Slot Morlock Jets on your strongest weapon and cast Prostasia, Herakles, and Magic Ward.',
          'Lure Death First: jog briefly toward Ogre Zombie, then immediately reverse back to the start so Death teleports right beside you. Chain Death’s Body (8 Chain Evasion), then finish Ogre Zombie’s Body with Piercing/Fire.',
        ],
      },
      {
        name: 'Time Trial: Powered-Up [[SPOILER:B3 Superboss|Asura]] (Tigertail Sigil)',
        zoneAndClass: 'The Keep — Wiping Blood from Blades (S) · Human · 999 HP / 999 MP · Wears Marlene’s Ring!',
        threats: '407 physical Defense and 50% Chain Evasion on every limb, Avalanche/Judgment/Apocalypse spells, and a tight 30-second Excellent!! timer.',
        strategy: [
          'Warlock Magic bypasses Marlene’s Ring’s +25 Class bonus and physical Defense! Slot Marid Aquamarines on your Staff, cast Enlighten and Frost Fusion (22 MP), and use a Mana Root to refill MP.',
          'MP Rule: if your Max MP is 88 or higher, cast Avalanche Lv. 2 (44 MP) twice; if below 88 MP, cast Avalanche Lv. 4 (60 MP) plus Mana items. Keep Leadbones or spells canceling Surging Balm!',
          'Low-INT Backup: single-target Aqua Blast or Lightning Bolt (Fusion-boosted Blunt), or Lv. 3 Break Arts Double Fang (Dagger) or Swallow Slash (Great Sword) — skip untargetable Lv. 2 and Lv. 4 Break Arts because they hit her Light-weak Head.',
        ],
      },
    ],
    storyModeEssential: false,
  },
];

export const TRICKY_MAP_ROOMS: TrickyRoomEntry[] = [
  { id: 'rm-01-maiden-b2', zone: 'Iron Maiden B2 (22 rooms)', roomOrCondition: 'Full Loop from The Strappado: W → W → S → E → N → N → W → S → W (plus Lead Sprinkler & Squassation off The Spider)', whyMissed: 'Map is disabled until B3; the fastest E → E → N shortcut skips 7 warping rooms (and S → S → W → N skips 6) plus the 2 side Hoplite chests off The Spider!' },
  { id: 'rm-02-gallows', zone: 'Wine Cellar (18 rooms) & Dual-Version Rooms', roomOrCondition: 'The Gallows, Room of Rotten Grapes, Chamber of Fear & The Lamenting Mother', whyMissed: 'Open the Pelta Shield chest in The Gallows on your first visit and return with the Chest Key for the Circle Shield chest (both count toward 52). These four rooms also have two distinct map versions after story/quake changes, while Duke Bardorba’s Manor (prologue) and cutscene-only rooms do not count toward the 361 total.' },
  { id: 'rm-03-quarry', zone: 'Limestone Quarry (31 rooms)', roomOrCondition: 'Excavated Hollow, West Loop (Atone for Eternity–Rotten Core) & Auction Block 4-room Silver Key wing', whyMissed: 'Excavated Hollow sits physically hidden underneath another room on the 3D map, and many players only take the East fork from The Ore Road.' },
  { id: 'rm-04-cathedral', zone: 'Great Cathedral (34 rooms)', roomOrCondition: 'Convent Room (L2), Where Darkness Spreads (L1 Cloudstone), Flayed Confessional, Monk’s Leap', whyMissed: 'Where Darkness Spreads is reachable ONLY by riding the Cloudstone down from L2 An Arrow into Darkness; Convent Room requires Iron Crab’s lift in Into Holy Battle.' },
  { id: 'rm-05-mines-b2', zone: 'Abandoned Mines B2 (29 rooms) & Undercity West (28)', roomOrCondition: 'Corner of Prayers → Hope Obstructed → Work, Then Die → Bandits’ Hollow (+ Washing-Woman’s Way Silver Key loop)', whyMissed: 'Contains zero treasure chests, making both connectors invisible to chest-only sweeps.' },
  { id: 'rm-06-catacombs-snowfly', zone: 'Catacombs (18), Sanctum (13) & Snowfly (26)', roomOrCondition: 'Elevated crate door (Rodent-Ridden Chamber), Alchemists’ Lab, Snowfly dead-end clearings', whyMissed: 'Twisting, looping forest exits (Traces of the Beast, Woodcutter’s Run, Hollow Hills, Silent Hedges) and elevated crate ledges hide several countable rooms.' },
  { id: 'rm-07-roof-99', zone: 'Great Cathedral Roof (2 rooms)', roomOrCondition: 'Great Cathedral Roof — Dome & Paling (Rooms #360 & #361)', whyMissed: 'Duke Bardorba’s Manor (prologue) does not count; max display at L4 The Atrium save point is 99% (359/361) because Dome and Paling count only on clear (84% pre-roof → 85% clear on Cycle 1; 99% → 100% on NG+).' },
];
