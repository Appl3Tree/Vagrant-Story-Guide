import type { TitleEntry } from '../types/guide';

export const TITLES_DATA: TitleEntry[] = [
  { id: 'tit-01-seeker', number: 1, name: 'Seeker of Truth', group: 'Core #01–#16 (Rank 16 Required)', requirement: 'Finish the game once.', codeNote: 'Unlocks New Game+ and the Rood Inverse seal.' },
  { id: 'tit-02-conqueror-dark', number: 2, name: 'Conqueror of the Dark', group: 'Core #01–#16 (Rank 16 Required)', requirement: 'Finish a playthrough in under 10 hours (9:59 or faster).', codeNote: 'The RetroAchievements "Fresh" version requires a brand-new first playthrough save!' },
  { id: 'tit-03-treasure', number: 3, name: 'Treasure Hunter', group: 'Core #01–#16 (Rank 16 Required)', requirement: 'Open all 52 treasure chests in a single New Game+ run.', codeNote: 'Includes BOTH chests in The Gallows (first visit + Stock Sigil return).' },
  { id: 'tit-04-wanderer', number: 4, name: 'Wanderer in Darkness', group: 'Core #01–#16 (Rank 16 Required)', requirement: 'Reach 100% Map: visit all 361 countable rooms in a single New Game+ run.', codeNote: 'Shows 99% (359/361) at The Atrium; Dome + Paling complete 361/361!' },
  { id: 'tit-05-gaeus', number: 5, name: 'Destroyer of Gaeus', group: 'Core #01–#16 (Rank 16 Required)', requirement: 'Defeat Damascus Golem (Forgotten Pathway, New Game+).', codeNote: 'Weak to Blunt + Air.' },
  { id: 'tit-06-snowplains', number: 6, name: 'Hunter of the Snowplains', group: 'Core #01–#16 (Rank 16 Required)', requirement: 'Defeat Damascus Crab (Snowfly Forest East, New Game+).', codeNote: 'Drops the Platinum Key; weak to Blunt + Fire.' },
  { id: 'tit-07-wood', number: 7, name: 'Ally of the Wood', group: 'Core #01–#16 (Rank 16 Required)', requirement: 'Defeat Ravana (Iron Maiden B2 — Pressing, New Game+).', codeNote: 'Drops the Schirra Sigil.' },
  { id: 'tit-08-wyrm', number: 8, name: 'Slayer of the Wyrm', group: 'Core #01–#16 (Rank 16 Required)', requirement: 'Defeat Dragon Zombie (Iron Maiden B2 — The Saw, New Game+).', codeNote: 'Drops the Marigold Sigil.' },
  { id: 'tit-09-death', number: 9, name: 'Vanquisher of Death', group: 'Core #01–#16 (Rank 16 Required)', requirement: 'Defeat Death & Ogre Zombie (Iron Maiden B2 — The Shin-Vice, New Game+).', codeNote: 'Drops the Azalea Sigil.' },
  { id: 'tit-10-asura', number: 10, name: 'Warrior of [[SPOILER:B3 Superboss|Asura]]', group: 'Core #01–#16 (Rank 16 Required)', requirement: 'Defeat [[SPOILER:B3 Superboss|Asura]] (Iron Maiden B3, 999 HP, New Game+).', codeNote: 'Drops the Tigertail Sigil.' },
  { id: 'tit-11-time', number: 11, name: 'Conqueror of Time', group: 'Core #01–#16 (Rank 16 Required)', requirement: 'Clear all 8 Keep Time Trials (New Game+).', codeNote: 'North American version quirk: unlocks on ANY clear; RetroAchievements requires "Excellent!!" (under 30.00s) on all 8.' },
  { id: 'tit-12-brilliance', number: 12, name: 'Knight of Brilliance', group: 'Core #01–#16 (Rank 16 Required)', requirement: 'Land a 30-hit Chain or higher.', codeNote: 'Exactly 30 hits unlocks it (practice on Training Dummies!).' },
  { id: 'tit-13-new-world', number: 13, name: 'Bearer of the New World', group: 'Core #01–#16 (Rank 16 Required)', requirement: 'Obtain the Gold Key (Undercity West — The Crumbling Market, New Game+).', codeNote: 'Opens Godhands and the Forgotten Pathway.' },
  { id: 'tit-14-hoard', number: 14, name: 'Hoard-Finder', group: 'Core #01–#16 (Rank 16 Required)', requirement: 'Obtain the Chest Key (Iron Maiden B1 — Spanish Tickler).', codeNote: 'Can be earned on your very first playthrough!' },
  { id: 'tit-15-might', number: 15, name: 'Hands of Might', group: 'Core #01–#16 (Rank 16 Required)', requirement: 'Learn all 40 Break Arts (10 weapon styles × 4, including Bare Hands).', codeNote: 'Progress carries over across playthroughs.' },
  { id: 'tit-16-skill', number: 16, name: 'Hands of Skill', group: 'Core #01–#16 (Rank 16 Required)', requirement: 'Learn all 28 Battle Abilities (14 Chain + 14 Defense).', codeNote: 'Completing Titles #01–#16 plus 100M Score earns Grand Master Breaker!' },
  { id: 'tit-17-wyrding', number: 17, name: 'Wanderer of the Wyrding (No-Save)', group: 'Challenge #17–#20 (Single-Cycle)', requirement: 'Finish a full playthrough without saving once.', codeNote: 'TRAP: Using a Container forces a Memory Card save and VOIDS this title!' },
  { id: 'tit-18-legend', number: 18, name: 'Adventurer of Legend (No-Magic)', group: 'Challenge #17–#20 (Single-Cycle)', requirement: 'Finish a playthrough without casting spells or reading Grimoires.', codeNote: 'Do not cast or read any magic; the RetroAchievements "Fresh" version requires a brand-new first playthrough save.' },
  { id: 'tit-19-werreour', number: 19, name: 'Lone Werreour (No Battle Abilities)', group: 'Challenge #17–#20 (Single-Cycle)', requirement: 'Finish a playthrough without using any Chain or Defense Abilities.', codeNote: 'Keep Chain and Defense Abilities unused all run; the RetroAchievements "Fresh" version requires a brand-new first playthrough save.' },
  { id: 'tit-20-pride', number: 20, name: 'Knight of Pride (No Break Arts)', group: 'Challenge #17–#20 (Single-Cycle)', requirement: 'Finish a playthrough without using any Break Arts.', codeNote: 'Never trigger a Break Art during the run.' },
  { id: 'tit-21-bloodthirsty', number: 21, name: 'Blood-thirsty Hunter (30,000+ KILLS)', group: 'Mastery #21–#32 (Kills & Attacks)', requirement: 'Defeat at least 5,000 enemies in EACH of the 6 Classes (Human, Beast, Undead, Phantom, Dragon, Evil).', codeNote: 'Counts cumulative KILLS across playthroughs (worth 50 points on RetroAchievements).' },
  { id: 'tit-22-arms', number: 22, name: 'Master of Arms (50,000+ ATTACKS)', group: 'Mastery #21–#32 (Kills & Attacks)', requirement: 'Attack at least 5,000 times with EACH of the 10 weapon types (including Bare Hands).', codeNote: 'Counts ATTACKS, not kills! (Worth 50 points on RetroAchievements.)' },
  { id: 'tit-23-32-weapons', number: 23, name: 'Titles #23–#32: 500+ Attacks per Weapon Type (10 Titles)', group: 'Mastery #21–#32 (Kills & Attacks)', requirement: '#23 Silent Assassin (Dagger) · #24 Great Swordsman (Sword) · #25 Master of Blades (Great Sword) · #26 Steel Dragoon (Axe/Mace) · #27 The Earthshaker (Great Axe) · #28 Sweeper of the Dark (Staff) · #29 Acolyte of Iron (Heavy Mace) · #30 Spearsman of the Gale (Polearm) · #31 Heaven’s Huntsman (Crossbow) · #32 Master Martial Artist (Bare Hands).', codeNote: 'Each counts ATTACKS (500+), not kills — you will unlock all 10 on the way to Title #22.' },
];

export const RA_AND_GMB_NOTES = [
  {
    title: 'Grand Master Breaker (Rank 16) — Exact Rank Rules & 100M Farming',
    detail: 'There is no "50,000 Mastery Points" title! Score unlocks 16 Riskbreaker Ranks: Ranks 1–13 run from 0 to 40M with no titles needed; Rank 14 (Radiant Knight) needs 60M + 8 of Titles #01–#16; Rank 15 (Grand Paladin) needs 75M + 12 of Titles #01–#16; Rank 16 (Grand Master Breaker) requires 100,000,000 points + ALL 16 of Titles #01–#16 (Titles #17–#32 are not required). Fast 100M method: streak-hit the Dragon Dummy (City Walls South — The Boy’s Training Room) or Keep Time Trial Dragons using ONE consistent Great Sword, Great Axe, or Heavy Mace at low HP with Raging Ache — never swap weapons, cast magic, use items or Break Arts, or take a hit, or your streak multiplier resets. For Title #12 (30-hit Chain), watch for the Chain timing window to speed up slightly around hits 15–19.',
  },
  {
    title: 'RetroAchievements — 200 Achievements · 1,290 Points (North American Version Only)',
    detail: 'Only the North American PS1 edition (SLUS-01040) is supported by RetroAchievements — PAL and Japanese versions are not supported. The set covers 38 leaderboards, all 18 "Evolve, or Die!!" crate puzzles, all 7 Training Dummies, and brand-new first-playthrough challenge runs.',
  },
  {
    title: 'Important RetroAchievements Missable Warning — Post-Boss Stat-Wheel Rank Skips!',
    detail: 'Riskbreaker Rank achievements ONLY unlock on the post-boss stat wheel (not from the Score menu!). Never grind past two or more Rank thresholds between bosses, or you will skip the middle Rank achievement on that save file.',
  },
];
