import type { NavTabId, PhaseId, RegionMode } from '../types/guide';

export const GUIDE_SLUG = 'vagrant-story';
export const GUIDE_TITLE = 'Vagrant Story';
export const GUIDE_SUBTITLE = '100% Riskbreaker’s Grimoire — 361 Rooms, 52 Chests, 6 Workshops, Iron Maiden B3 & 32 Titles';

export const STORAGE_KEY = 'vagrantStoryGuide.state.v2';
export const THEME_STORAGE_KEY = 'vagrantStoryGuide.theme';
export const COMPANION_STORAGE_KEY = 'ff-guides:companion:vagrant-story';

export const PHASE_META: {
  id: PhaseId;
  order: number;
  label: string;
  shortLabel: string;
  scope: string;
  highlight?: string;
}[] = [
  { id: 'act1-infiltration', order: 1, label: 'Act I: Manor, Wine Cellar, Catacombs & Sanctum', shortLabel: 'Act I', scope: 'Work of Art, Minotaur/Dullahan/Dragon, Degenerate/Analyze/Prostasia', highlight: '2 CHESTS IN THE GALLOWS!' },
  { id: 'act2-city', order: 2, label: 'Act II: Town Center, Mines B1, Snowfly & Keep', shortLabel: 'Act II', scope: 'Magic Hammer, Keane’s Crafts, Junction Point, Teleportation (Lich)', highlight: 'TELEPORTATION = LICH BOSS' },
  { id: 'act3-cathedral', order: 3, label: 'Act III: Quarry, Kiltia, Iron Maiden B1 & Cathedral', shortLabel: 'Act III', scope: 'Metal Works, Chest Key (B1), Banish ~5.1% (13/255), Final Boss', highlight: 'MISC. ITEMS WIPED ON NG+!' },
  { id: 'ngplus-rood', order: 4, label: 'NG+ Rood Inverse: Godhands, Gold & Platinum Keys', shortLabel: 'NG+ Rood', scope: '4 Rood Inverse Doors, Godhands (All 7 Materials), 8 Keep Time Trials', highlight: '361 ROOMS & 52 CHESTS' },
  { id: 'iron-maiden', order: 5, label: 'Iron Maiden B2–B3: Damascus Farm & Final Superboss', shortLabel: 'Iron Maiden', scope: 'Last Crusader (Holy Win & Arturos), Low-HP Crusader Farming (149 HP or less), B3 Boss', highlight: 'HOLY WIN & MARLENE’S RING' },
];

export const REGION_META: Record<
  RegionMode,
  {
    label: string;
    shortLabel: string;
    summary: string;
  }
> = {
  'na-ntsc': {
    label: 'North America NTSC-U (SLUS-01040 · RetroAchievements)',
    shortLabel: 'North America',
    summary:
      'Only version supported by RetroAchievements (200 achievements / 1,290 points). Runs at 60 Hz full-screen with Alexander O. Smith’s English script; Raging Ache deals 10% of missing HP and Instill deals 10% of base damage (plus restores weapon PP).',
  },
  'pal-jp': {
    label: 'PAL 50Hz (SLES-02754/55/56) & Japanese NTSC-J (SLPS-02377)',
    shortLabel: 'PAL / Japan',
    summary:
      'The Japanese version has much stronger Raging Ache (20% of missing HP) and Instill (deals 10% of the enemy’s Max HP). PAL runs at 50 Hz with black borders and gives 2 extra frames on Chain timing windows. Neither PAL nor Japanese discs are supported by RetroAchievements.',
  },
};

export const NAV_TABS: {
  id: NavTabId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  { id: 'hub', label: 'Riskbreaker Hub', shortLabel: 'Hub', description: '100% progress, 361-room roadmap, and Grand Master Breaker milestones' },
  { id: 'walkthrough', label: 'Walkthrough & Map', shortLabel: 'Walkthrough', description: '16 step-by-step stops (first playthrough and New Game+) plus tricky map rooms' },
  { id: 'workshops-gear', label: 'Workshops & Crafting', shortLabel: 'Workshops', description: 'All 6 Workshops, Damascus forging recipes, Holy Win, and top gems' },
  { id: 'combat-magic', label: 'Combat, Break Arts & Magic', shortLabel: 'Combat/Magic', description: 'RISK and Phantom Points rules, 28 Battle Abilities, 40 Break Arts, and all 51 spells' },
  { id: 'bosses-versions', label: 'Superbosses & Versions', shortLabel: 'Bosses', description: 'New Game+ Iron Maiden bosses, regional differences, and Container storage rules' },
  { id: 'titles-ra', label: '32 Titles & Achievements', shortLabel: '32 Titles', description: 'All 32 in-game Titles, Grand Master Breaker rank, and RetroAchievements warnings' },
  { id: 'notes', label: 'Riskbreaker’s Journal', shortLabel: 'Journal', description: 'Run tracker, personal notes, backup files, and cloud sync' },
];

export const RISK_GATES: { id: string; label: string; requiredIds: string[] }[] = [
  { id: 'gate-cycle1', label: 'Playthrough 1 Cleared (Unlocks Rood Inverse NG+)', requiredIds: ['wt-10-great-cathedral'] },
  { id: 'gate-godhands', label: 'Godhands & Gold Key Unlocked (All 7 Materials)', requiredIds: ['wt-11-ngplus-godhands'] },
  { id: 'gate-platinum', label: 'Platinum Key & Iron Maiden B2–B3 Unlocked', requiredIds: ['wt-12-ngplus-snowfly-golem'] },
  { id: 'gate-map-chests', label: '361/361 Rooms (100% Map) & 52/52 Chests in 1 Cycle', requiredIds: ['tit-03-treasure', 'tit-04-wanderer'] },
  { id: 'gate-maiden-b3', label: 'Iron Maiden B3 Boss & All 8 Keep Time Trials Cleared', requiredIds: ['wt-15-iron-maiden-b3', 'wt-16-time-trials-gmb'] },
  { id: 'gate-gmb', label: 'Grand Master Breaker (100M Score + Titles #01–#16)', requiredIds: ['tit-15-might', 'tit-16-skill'] },
];
