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
  { id: 'act3-cathedral', order: 3, label: 'Act III: Quarry, Kiltia, Iron Maiden B1 & Cathedral', shortLabel: 'Act III', scope: 'Metal Works, Chest Key (B1), Banish (13/255), Final Boss', highlight: 'MISC. ITEMS WIPED ON NG+!' },
  { id: 'ngplus-rood', order: 4, label: 'NG+ Rood Inverse: Godhands, Gold & Platinum Keys', shortLabel: 'NG+ Rood', scope: '3 Rood Inverse Doors, Godhands (All 7 Materials), 8 Keep Time Trials', highlight: '361 ROOMS & 52 CHESTS' },
  { id: 'iron-maiden', order: 5, label: 'Iron Maiden B2–B3: Damascus Farm & Final Superboss', shortLabel: 'Iron Maiden', scope: 'Last Crusader (Holy Win/Arturos), Dark Crusader <=149 HP, B3 Boss', highlight: 'HOLY WIN & MARLENE’S RING' },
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
    label: 'NA NTSC-U (SLUS-01040 · RetroAchievements #11275)',
    shortLabel: 'NA NTSC-U (RA)',
    summary:
      'ONLY region supported by RetroAchievements #11275 (200 achievements / 1,290 pts)! 60 Hz full-screen, Alexander O. Smith’s iconic English script; Raging Ache = 10% missing HP, Instill = 10% base dmg.',
  },
  'pal-jp': {
    label: 'PAL 50Hz (SLES-02754/55/56) & JP NTSC-J (SLPS-02377)',
    shortLabel: 'PAL / JP',
    summary:
      'JP features much stronger Raging Ache (20% missing HP) and Instill (10% enemy Max HP!). PAL runs at 50 Hz with borders and grants +2 extra frames on Chain timing windows. Neither PAL nor JP is supported by RA #11275.',
  },
};

export const NAV_TABS: {
  id: NavTabId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  { id: 'hub', label: 'Riskbreaker Hub', shortLabel: 'Hub', description: '100% progress, 361-room roadmap & Grand Master Breaker gates' },
  { id: 'walkthrough', label: 'Leá Monde & NG+ Map', shortLabel: 'Walkthrough', description: '16 chronological stops (Cycle 1 + NG+ Rood Inverse) & tricky rooms' },
  { id: 'workshops-gear', label: '6 Workshops & Damascus', shortLabel: 'Workshops', description: 'All 6 Workshops, 8 Blade/4 Armor Damascus recipes, Holy Win & Arturos' },
  { id: 'combat-magic', label: 'RISK, 40 Break Arts & Magic', shortLabel: 'Combat/Magic', description: 'Disc-verified RISK/PP math, 28 Battle Abilities, 40 Break Arts & 50 Spells' },
  { id: 'bosses-versions', label: 'Superbosses & Versions', shortLabel: 'Bosses', description: 'NG+ Iron Maiden B2–B3 bosses, NA/PAL/JP balance & Container I/O quirks' },
  { id: 'titles-ra', label: '32 Titles, GMB & RA #11275', shortLabel: '32 Titles', description: 'All 32 code-verified Titles, 100M GMB rank & RA #11275 missable traps' },
  { id: 'notes', label: 'Riskbreaker’s Journal', shortLabel: 'Journal', description: 'Per-account Cycle/Score/Map/Chest telemetry, notes, JSON backup & Cloud Sync' },
];

export const RISK_GATES: { id: string; label: string; requiredIds: string[] }[] = [
  { id: 'gate-cycle1', label: 'Playthrough 1 Cleared (Unlocks Rood Inverse NG+)', requiredIds: ['wt-10-great-cathedral'] },
  { id: 'gate-godhands', label: 'Godhands & Gold Key Unlocked (All 7 Materials)', requiredIds: ['wt-11-ngplus-godhands'] },
  { id: 'gate-platinum', label: 'Platinum Key & Iron Maiden B2–B3 Unlocked', requiredIds: ['wt-12-ngplus-snowfly-golem'] },
  { id: 'gate-map-chests', label: '361/361 Rooms (100% Map) & 52/52 Chests in 1 Cycle', requiredIds: ['tit-03-treasure', 'tit-04-wanderer'] },
  { id: 'gate-maiden-b3', label: 'Iron Maiden B3 Boss & All 8 Keep Time Trials Cleared', requiredIds: ['wt-15-iron-maiden-b3', 'wt-16-time-trials-gmb'] },
  { id: 'gate-gmb', label: 'Grand Master Breaker (100M Score + Titles #01–#16)', requiredIds: ['tit-15-might', 'tit-16-skill'] },
];
