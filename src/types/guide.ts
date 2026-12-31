export type ThemeMode = 'dark' | 'light';
export type RegionMode = 'na-ntsc' | 'pal-jp';
export type GuideMode = 'completionist' | 'story';

export type PhaseId = 'act1-infiltration' | 'act2-city' | 'act3-cathedral' | 'ngplus-rood' | 'iron-maiden';

export type NavTabId =
  | 'hub'
  | 'walkthrough'
  | 'workshops-gear'
  | 'combat-magic'
  | 'bosses-versions'
  | 'titles-ra'
  | 'notes';

export interface GuidePreferences {
  theme: ThemeMode;
  regionMode: RegionMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
}

export interface GuideStateV2 {
  schemaVersion: 2;
  checked: Record<string, boolean>;
  preferences: GuidePreferences;
  notes: string;
  lastVisitedStopId?: string;
  updatedAt: number;
}

export interface CompanionState {
  activeTab: NavTabId;
  activePhaseFilter: PhaseId | 'all';
  showOnlyMissablesAndNGPlus: boolean;
}

export interface SyncConflict {
  ownerUid: string;
  authSeq: number;
  adoptedAnon?: boolean;
  localState: GuideStateV2;
  cloudState: GuideStateV2;
  onlyLocalIds: string[];
  onlyCloudIds: string[];
}

export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'conflict' | 'error' | 'local-only';

export interface StopPickup {
  id: string;
  name: string;
  location: string;
  category: 'sigil' | 'key' | 'workshop' | 'grimoire' | 'gear' | 'boss';
}

export interface BossGuide {
  name: string;
  zoneAndClass: string;
  threats: string;
  strategy: string[];
}

export interface RoomPuzzleNote {
  room: string;
  solution: string;
}

export interface StopChestEntry {
  room: string;
  lock?: 'Unlocked' | 'Unlock Spell' | 'Chest Key';
  contents: string;
}

export interface NewMechanicNote {
  name: string;
  explanation: string;
}

export interface WalkthroughStop {
  id: string;
  order: number;
  phaseId: PhaseId;
  phaseLabel: string;
  zoneBadge: string;
  title: string;
  spoilerTitle?: string;
  warningNote?: string;
  newMechanics?: NewMechanicNote[];
  summary: string;
  steps: string[];
  roomRoute?: string[];
  puzzles?: RoomPuzzleNote[];
  chests?: StopChestEntry[];
  pickups: StopPickup[];
  boss?: BossGuide;
  bosses?: BossGuide[];
  storyModeEssential: boolean;
}

export interface TrickyRoomEntry {
  id: string;
  zone: string;
  roomOrCondition: string;
  whyMissed: string;
}

export interface WorkshopEntry {
  id: string;
  name: string;
  location: string;
  materials: string;
  accessAndRole: string;
}

export interface UltimateGearEntry {
  id: string;
  name: string;
  category: string;
  dropOrRecipe: string;
  statsAndMeta: string;
}

export interface BreakArtSetEntry {
  id: string;
  weaponStyle: string;
  artsAndKills: string;
  tacticalNote: string;
}

export interface RareGrimoireEntry {
  id: string;
  spellAndGrimoire: string;
  schoolAndMp: string;
  sourceAndRate: string;
}

export interface SuperbossEntry {
  id: string;
  name: string;
  spoilerAlias?: string;
  location: string;
  classAndDrops: string;
  tactics: string;
}

export interface TitleEntry {
  id: string;
  number: number;
  name: string;
  group: 'Core #01–#16 (Rank 16 Required)' | 'Challenge #17–#20 (Single-Cycle)' | 'Mastery #21–#32 (Kills & Attacks)';
  requirement: string;
  codeNote: string;
}
