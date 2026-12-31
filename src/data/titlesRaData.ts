import type { TitleEntry } from '../types/guide';

export const TITLES_DATA: TitleEntry[] = [
  { id: 'tit-01-seeker', number: 1, name: 'Seeker of Truth', group: 'Core #01–#16 (GMB Required)', requirement: 'Finish the game once (clearCount != 0).', codeNote: 'Unlocks Rood Inverse NG+.' },
  { id: 'tit-02-conqueror-dark', number: 2, name: 'Conqueror of the Dark', group: 'Core #01–#16 (GMB Required)', requirement: 'Clear a cycle in under 10 hours (< 600 min, i.e., 9:59 or faster).', codeNote: 'RA #109626 Fresh version requires Cycle 1 new file!' },
  { id: 'tit-03-treasure', number: 3, name: 'Treasure Hunter', group: 'Core #01–#16 (GMB Required)', requirement: 'Open all 52 treasure chests in a single NG+ cycle.', codeNote: 'Includes BOTH Gallows chests (initial + Stock Sigil revisit).' },
  { id: 'tit-04-wanderer', number: 4, name: 'Wanderer in Darkness', group: 'Core #01–#16 (GMB Required)', requirement: 'Reach 100% Map: visit all 361 countable rooms in a single NG+ cycle.', codeNote: 'Displays 99% (359/361) at Atrium; Dome+Paling hits 361/361!' },
  { id: 'tit-05-gaeus', number: 5, name: 'Destroyer of Gaeus', group: 'Core #01–#16 (GMB Required)', requirement: 'Defeat Damascus Golem (Forgotten Pathway, NG+).', codeNote: 'Weak to Blunt + Air.' },
  { id: 'tit-06-snowplains', number: 6, name: 'Hunter of the Snowplains', group: 'Core #01–#16 (GMB Required)', requirement: 'Defeat Damascus Crab (Snowfly Forest East, NG+).', codeNote: 'Drops Platinum Key; weak to Blunt + Fire.' },
  { id: 'tit-07-wood', number: 7, name: 'Ally of the Wood', group: 'Core #01–#16 (GMB Required)', requirement: 'Defeat Ravana (Iron Maiden B2 — Pressing, NG+).', codeNote: 'Drops Schirra Sigil.' },
  { id: 'tit-08-wyrm', number: 8, name: 'Slayer of the Wyrm', group: 'Core #01–#16 (GMB Required)', requirement: 'Defeat Dragon Zombie (Iron Maiden B2 — The Saw, NG+).', codeNote: 'Drops Marigold Sigil.' },
  { id: 'tit-09-death', number: 9, name: 'Vanquisher of Death', group: 'Core #01–#16 (GMB Required)', requirement: 'Defeat Death & Ogre Zombie (Iron Maiden B2 — Shin-Vice, NG+).', codeNote: 'Drops Azalea Sigil.' },
  { id: 'tit-10-asura', number: 10, name: 'Warrior of [[SPOILER:B3 Superboss|Asura]]', group: 'Core #01–#16 (GMB Required)', requirement: 'Defeat [[SPOILER:B3 Superboss|Asura]] (Iron Maiden B3, 999 HP, NG+).', codeNote: 'Drops Tigertail Sigil.' },
  { id: 'tit-11-time', number: 11, name: 'Conqueror of Time', group: 'Core #01–#16 (GMB Required)', requirement: 'Clear all 8 Keep Time Trials (NG+).', codeNote: 'NA CODE QUIRK: pops on ANY clear; RA #11275 requires <30.00s Excellent!! on all 8.' },
  { id: 'tit-12-brilliance', number: 12, name: 'Knight of Brilliance', group: 'Core #01–#16 (GMB Required)', requirement: 'Land a 30+ hit Chain (maxChain >= 30).', codeNote: 'Exactly 30 unlocks it (practice on Training Dummies!).' },
  { id: 'tit-13-new-world', number: 13, name: 'Bearer of the New World', group: 'Core #01–#16 (GMB Required)', requirement: 'Obtain the Gold Key (Undercity West — Crumbling Market, NG+).', codeNote: 'Opens Godhands & Forgotten Pathway.' },
  { id: 'tit-14-hoard', number: 14, name: 'Hoard-Finder', group: 'Core #01–#16 (GMB Required)', requirement: 'Obtain the Chest Key (Iron Maiden B1 — Spanish Tickler).', codeNote: 'Obtainable in Playthrough 1!' },
  { id: 'tit-15-might', number: 15, name: 'Hands of Might', group: 'Core #01–#16 (GMB Required)', requirement: 'Learn all 40 Break Arts (10 weapon styles × 4, incl. Bare Hands).', codeNote: 'Cumulative across cycles.' },
  { id: 'tit-16-skill', number: 16, name: 'Hands of Skill', group: 'Core #01–#16 (GMB Required)', requirement: 'Learn all 28 Battle Abilities (14 Chain + 14 Defense).', codeNote: 'Completing #01–#16 + 100M Score = Grand Master Breaker!' },
  { id: 'tit-17-wyrding', number: 17, name: 'Wanderer of the Wyrding (No-Save)', group: 'Challenge #17–#20 (Single-Cycle)', requirement: 'Clear a cycle with 0 saves (currentGameSaveCount == 0).', codeNote: 'TRAP: Using a Container forces a Memory Card save and VOIDS this title!' },
  { id: 'tit-18-legend', number: 18, name: 'Adventurer of Legend (No-Magic)', group: 'Challenge #17–#20 (Single-Cycle)', requirement: 'Clear a cycle without casting spells OR reading Grimoires.', codeNote: 'magicUsed == 0; RA #109630 Fresh version requires Cycle 1.' },
  { id: 'tit-19-werreour', number: 19, name: 'Lone Werreour (No Battle Abilities)', group: 'Challenge #17–#20 (Single-Cycle)', requirement: 'Clear a cycle with 0 Chain or Defense Abilities used.', codeNote: 'battleAbilitiesUsed == 0; RA #109632 Fresh version requires Cycle 1.' },
  { id: 'tit-20-pride', number: 20, name: 'Knight of Pride (No Break Arts)', group: 'Challenge #17–#20 (Single-Cycle)', requirement: 'Clear a cycle with 0 Break Arts used.', codeNote: 'breakArtsUsed == 0.' },
  { id: 'tit-21-bloodthirsty', number: 21, name: 'Blood-thirsty Hunter (30,000+ KILLS)', group: 'Mastery #21–#32 (Kills & Attacks)', requirement: 'Defeat >=5,000 enemies of EACH of the 6 Classes (Human/Beast/Undead/Phantom/Dragon/Evil).', codeNote: 'Cumulative KILLS (RA #109657, 50 pts!).' },
  { id: 'tit-22-arms', number: 22, name: 'Master of Arms (50,000+ ATTACKS)', group: 'Mastery #21–#32 (Kills & Attacks)', requirement: 'Attack >=5,000 times with EACH of the 10 weapon types (incl. Bare Hands).', codeNote: 'ATTACKS, not kills! (RA #109658, 50 pts!).' },
  { id: 'tit-23-32-weapons', number: 23, name: 'Titles #23–#32: 500+ Attacks per Weapon Type (10 Titles)', group: 'Mastery #21–#32 (Kills & Attacks)', requirement: '#23 Silent Assassin (Dagger) · #24 Great Swordsman (Sword) · #25 Master of Blades (Great Sword) · #26 Steel Dragoon (Axe/Mace) · #27 The Earthshaker (Great Axe) · #28 Sweeper of the Dark (Staff) · #29 Acolyte of Iron (Heavy Mace) · #30 Spearsman of the Gale (Polearm) · #31 Heaven’s Huntsman (Crossbow) · #32 Master Martial Artist (Bare Hands).', codeNote: 'Each counts ATTACKS (>=500), not kills; unlocks naturally on the road to #22!' },
];

export const RA_AND_GMB_NOTES = [
  {
    title: 'Grand Master Breaker (Rank 16) — Decompiled NA Formula & 100M Farming',
    detail: 'There is NO "50,000 Mastery Points" title! Score governs 16 Riskbreaker Ranks: Ranks 1–13 (0 → 40M, 0 titles); Rank 14 Radiant Knight = 60M + 8 of #01–#16; Rank 15 Grand Paladin = 75M + 12 of #01–#16; Rank 16 Grand Master Breaker = 100,000,000 points + ALL 16 of Titles #01–#16 (#17–#32 NOT required!). Fast 100M method (RandomNumbers): streak-kill the Dragon Dummy (City Walls South — The Boy’s Training Room) or Keep Time Trial Dragons using ONE consistent Great Sword / Great Axe / Heavy Mace (low HP + Raging Ache; ZERO weapon swaps, magic, items, Break Arts, or enemy hits, which reset the streak multiplier!). For #12 Knight of Brilliance (30-chain): watch for the subtle chain-timing speed shift around hit 15–19.',
  },
  {
    title: 'RetroAchievements #11275 — 200 Achievements · 1,290 Points (NA ONLY!)',
    detail: 'Author NgNvNn (May 2020). ONLY NA SLUS-01040 (RA checksum 11bd9ae14acbfc7d0c700710086b412d) is supported — PAL & JP are unsupported! Includes 38 leaderboards, all 18 "Evolve, or Die!!" crate puzzles, all 7 Training Dummies, and Fresh Cycle 1 runs (#109626/#109628/#109630/#109632).',
  },
  {
    title: 'CRITICAL RA #11275 Missable Trap — Post-Boss Stat-Wheel Rank Skips!',
    detail: 'Riskbreaker Rank achievements ONLY trigger on the post-boss stat wheel (not the Score menu!). Never grind past multiple Rank thresholds between bosses or you will permanently skip intermediate Rank achievements on that save file!',
  },
];
