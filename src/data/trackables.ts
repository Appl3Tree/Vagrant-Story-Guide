import type { NavTabId } from '../types/guide';
import { TRICKY_MAP_ROOMS, WALKTHROUGH_STOPS } from './walkthroughData';

export interface TrackableItem {
  id: string;
  label: string;
  category: 'walkthrough' | 'map' | 'workshop' | 'gear' | 'combat' | 'title';
  tab: NavTabId;
  stopId?: string;
}

const STATIC_WORKSHOP_IDS: TrackableItem[] = [
  { id: 'ws-01-work-of-art', label: 'Workshop #1: Work of Art (Wood / Leather / Bronze)', category: 'workshop', tab: 'workshops-gear' },
  { id: 'ws-02-magic-hammer', label: 'Workshop #2: The Magic Hammer (Bronze / Iron)', category: 'workshop', tab: 'workshops-gear' },
  { id: 'ws-03-keanes-crafts', label: 'Workshop #3: Keane’s Crafts (Bronze / Iron / Hagane)', category: 'workshop', tab: 'workshops-gear' },
  { id: 'ws-04-junction-point', label: 'Workshop #4: Junction Point (Wood–Hagane, Cattleya)', category: 'workshop', tab: 'workshops-gear' },
  { id: 'ws-05-metal-works', label: 'Workshop #5: Metal Works (Silver / Damascus ONLY)', category: 'workshop', tab: 'workshops-gear' },
  { id: 'ws-06-godhands', label: 'Workshop #6: Godhands (NG+ ALL 7 Materials!)', category: 'workshop', tab: 'workshops-gear' },
];

const STATIC_GEAR_IDS: TrackableItem[] = [
  { id: 'ug-01-holy-win', label: 'Gear: Excalibur — Damascus Holy Win, ~1.2% (3/255) in B2 at 149 HP or less', category: 'gear', tab: 'workshops-gear' },
  { id: 'ug-02-rhomphaia', label: 'Gear: Damascus Rhomphaia ("Pinaka" / "Ascalon")', category: 'gear', tab: 'workshops-gear' },
  { id: 'ug-03-brandestoc', label: 'Gear: Damascus Brandestoc & Hagane Hand of Light', category: 'gear', tab: 'workshops-gear' },
  { id: 'ug-04-dread-hoplite', label: 'Gear: Dread Armor (Damascus) & Leather/Wood Hoplite Magic-Defense Set', category: 'gear', tab: 'workshops-gear' },
  { id: 'ug-05-marlene-arturos', label: 'Gear: Arturos Gem & Marlene’s Ring — ~3.1% (8/255)', category: 'gear', tab: 'workshops-gear' },
];

const STATIC_COMBAT_IDS: TrackableItem[] = [
  { id: 'ba-01-dagger', label: 'Break Arts (4/4): Dagger', category: 'combat', tab: 'combat-magic' },
  { id: 'ba-02-sword', label: 'Break Arts (4/4): Sword', category: 'combat', tab: 'combat-magic' },
  { id: 'ba-03-gsword', label: 'Break Arts (4/4): Great Sword', category: 'combat', tab: 'combat-magic' },
  { id: 'ba-04-axe-mace', label: 'Break Arts (4/4): Axe / Mace (Shared Set)', category: 'combat', tab: 'combat-magic' },
  { id: 'ba-05-gaxe', label: 'Break Arts (4/4): Great Axe', category: 'combat', tab: 'combat-magic' },
  { id: 'ba-06-hmace', label: 'Break Arts (4/4): Heavy Mace', category: 'combat', tab: 'combat-magic' },
  { id: 'ba-07-polearm', label: 'Break Arts (4/4): Polearm', category: 'combat', tab: 'combat-magic' },
  { id: 'ba-08-staff', label: 'Break Arts (4/4): Staff (Riskbreak)', category: 'combat', tab: 'combat-magic' },
  { id: 'ba-09-crossbow', label: 'Break Arts (4/4): Crossbow', category: 'combat', tab: 'combat-magic' },
  { id: 'ba-10-unarmed', label: 'Break Arts (4/4): Bare Hands (10th Set)', category: 'combat', tab: 'combat-magic' },
  { id: 'gr-01-banish', label: 'Grimoire: Banish — ~5.1% (13/255) from Harpy in Undercity East', category: 'combat', tab: 'combat-magic' },
  { id: 'gr-02-teleport', label: 'Spell: Teleportation (Lich Boss — Learned Automatically)', category: 'combat', tab: 'combat-magic' },
  { id: 'gr-03-core-buffs', label: 'Grimoires: Degenerate, Prostasia, Analyze & Herakles', category: 'combat', tab: 'combat-magic' },
  { id: 'gr-04-exorcism-eureka-curse', label: 'Grimoires: Exorcism, Eureka & Curse', category: 'combat', tab: 'combat-magic' },
  { id: 'gr-05-warlock-singles', label: 'All 50 Grimoire Spells & Single-Target Warlock Drops — ~3.1% (8/255)', category: 'combat', tab: 'combat-magic' },
];

const STATIC_TITLE_IDS: TrackableItem[] = [
  { id: 'tit-01-seeker', label: 'Title #01: Seeker of Truth', category: 'title', tab: 'titles-ra' },
  { id: 'tit-02-conqueror-dark', label: 'Title #02: Conqueror of the Dark (<10h)', category: 'title', tab: 'titles-ra' },
  { id: 'tit-03-treasure', label: 'Title #03: Treasure Hunter (52/52 Chests)', category: 'title', tab: 'titles-ra' },
  { id: 'tit-04-wanderer', label: 'Title #04: Wanderer in Darkness (361/361 Rooms)', category: 'title', tab: 'titles-ra' },
  { id: 'tit-05-gaeus', label: 'Title #05: Destroyer of Gaeus (Damascus Golem)', category: 'title', tab: 'titles-ra' },
  { id: 'tit-06-snowplains', label: 'Title #06: Hunter of the Snowplains (Damascus Crab)', category: 'title', tab: 'titles-ra' },
  { id: 'tit-07-wood', label: 'Title #07: Ally of the Wood (Ravana)', category: 'title', tab: 'titles-ra' },
  { id: 'tit-08-wyrm', label: 'Title #08: Slayer of the Wyrm (Dragon Zombie)', category: 'title', tab: 'titles-ra' },
  { id: 'tit-09-death', label: 'Title #09: Vanquisher of Death (Death & Ogre Zombie)', category: 'title', tab: 'titles-ra' },
  { id: 'tit-10-asura', label: 'Title #10: Warrior of [[SPOILER:B3 Superboss|Asura]]', category: 'title', tab: 'titles-ra' },
  { id: 'tit-11-time', label: 'Title #11: Conqueror of Time (8 Keep Time Trials)', category: 'title', tab: 'titles-ra' },
  { id: 'tit-12-brilliance', label: 'Title #12: Knight of Brilliance (30+ Chain)', category: 'title', tab: 'titles-ra' },
  { id: 'tit-13-new-world', label: 'Title #13: Bearer of the New World (Gold Key)', category: 'title', tab: 'titles-ra' },
  { id: 'tit-14-hoard', label: 'Title #14: Hoard-Finder (Chest Key)', category: 'title', tab: 'titles-ra' },
  { id: 'tit-15-might', label: 'Title #15: Hands of Might (All 40 Break Arts)', category: 'title', tab: 'titles-ra' },
  { id: 'tit-16-skill', label: 'Title #16: Hands of Skill (All 28 Battle Abilities)', category: 'title', tab: 'titles-ra' },
  { id: 'tit-17-wyrding', label: 'Title #17: Wanderer of the Wyrding (No-Save)', category: 'title', tab: 'titles-ra' },
  { id: 'tit-18-legend', label: 'Title #18: Adventurer of Legend (No-Magic)', category: 'title', tab: 'titles-ra' },
  { id: 'tit-19-werreour', label: 'Title #19: Lone Werreour (No Battle Abilities)', category: 'title', tab: 'titles-ra' },
  { id: 'tit-20-pride', label: 'Title #20: Knight of Pride (No Break Arts)', category: 'title', tab: 'titles-ra' },
  { id: 'tit-21-bloodthirsty', label: 'Title #21: Blood-thirsty Hunter (6 × 5,000 Kills)', category: 'title', tab: 'titles-ra' },
  { id: 'tit-22-arms', label: 'Title #22: Master of Arms (10 × 5,000 Attacks)', category: 'title', tab: 'titles-ra' },
  { id: 'tit-23-32-weapons', label: 'Titles #23–#32: 500+ Attacks per Weapon Type (10 Titles)', category: 'title', tab: 'titles-ra' },
];

export const ALL_TRACKABLES: TrackableItem[] = [
  ...WALKTHROUGH_STOPS.map((stop) => ({
    id: stop.id,
    label: `Stop ${stop.order}: ${stop.title}`,
    category: 'walkthrough' as const,
    tab: 'walkthrough' as const,
    stopId: stop.id,
  })),
  ...TRICKY_MAP_ROOMS.map((r) => ({
    id: r.id,
    label: `Map Check: ${r.zone} — ${r.roomOrCondition}`,
    category: 'map' as const,
    tab: 'walkthrough' as const,
    stopId: r.id,
  })),
  ...STATIC_WORKSHOP_IDS,
  ...STATIC_GEAR_IDS,
  ...STATIC_COMBAT_IDS,
  ...STATIC_TITLE_IDS,
];

export const TRACKABLE_LABELS: Record<string, string> = Object.fromEntries(
  ALL_TRACKABLES.map((t) => [t.id, t.label]),
);
