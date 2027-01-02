import type { NavTabId } from '../types/guide';

/**
 * Pure-leaf lazy Forge Combination, Combat Reference & Iron Maiden B1-B3 Dataset (ZERO runtime imports!).
 * Isolated into 0 B cold-load `forge-combination-deep` Vite chunk.
 *
 * Every material matrix cell, weapon dominance rank, upgrade ladder, training dummy cap,
 * spell-stacking rule, and Iron Maiden B1-B3 exit/drop rate is cross-verified against
 * JTilton's disc-extracted Combinations Guide v1.1 (\MENU\BLADE.SYD, SHIELD.SYD, ARMOR.SYD),
 * JTilton's Enemy FAQ v1.0, Beamup's Combat Mechanics Guide v2.1, Spatvark v2.60,
 * JungleJim's Ultimate Recipe FAQ v1.1, SRiesterer's Item Stats & Ultimate Armor FAQ v3,
 * and ser-pounce/rood-reverse NA PS1 (SLUS-01040) decompilation.
 */

export type BladeMaterial = 'Bronze' | 'Iron' | 'Hagane' | 'Silver' | 'Damascus';
export type ShieldMaterial = 'Wood' | 'Bronze' | 'Iron' | 'Hagane' | 'Silver' | 'Damascus';
export type ArmorMaterial = 'Leather' | 'Bronze' | 'Iron' | 'Hagane' | 'Silver' | 'Damascus';

export type BladeClassRankKey =
  | 'Heavy Mace'
  | 'Polearm'
  | 'Great Axe'
  | 'Great Sword'
  | 'Crossbow'
  | 'Axe / Mace'
  | 'Sword'
  | 'Staff'
  | 'Dagger';

export type ArmorSlotKey = 'Leg' | 'Arm' | 'Body' | 'Helm';

export interface MaterialCombineResult<TMat extends string> {
  readonly resultMaterial: TMat;
  readonly resultCategoryLabel: string;
  readonly outcome: 'upgrade' | 'preserved' | 'downgrade';
  readonly requiredWorkshop: string;
  readonly explanation: string;
}

export interface BladeLadderEntry {
  readonly id: string;
  readonly weaponClass: string;
  readonly dominanceRank: number;
  readonly ultimateBlade: string;
  readonly forgeable: boolean;
  readonly forgeCapBlade?: string;
  readonly finalChain: string;
  readonly acquisitionNote: string;
}

export interface DefenseRouteEntry {
  readonly id: string;
  readonly title: string;
  readonly badge: string;
  readonly ladder: string;
  readonly shortestPath: string;
  readonly keyWarning: string;
}

export interface TrainingDummyEntry {
  readonly id: string;
  readonly enemyClass: string;
  readonly roomAndArea: string;
  readonly unlockCondition: string;
  readonly affinityTrained: string;
}

export interface CombatDeepRule {
  readonly id: string;
  readonly title: string;
  readonly badge: string;
  readonly formula: string;
  readonly detail: string;
}

export interface IronMaidenKeyStep {
  readonly step: number;
  readonly keyOrSigil: string;
  readonly source: string;
  readonly opensDoor: string;
  readonly cycle: 'Playthrough 1+' | 'New Game+ Only';
}

export interface IronMaidenRoutePlan {
  readonly id: string;
  readonly title: string;
  readonly badge: string;
  readonly steps: readonly string[];
  readonly note: string;
}

export interface IronMaidenLowHpRoom {
  readonly id: string;
  readonly room: string;
  readonly enemy: string;
  readonly weaponAndMaterial: string;
  readonly gripAndGems: string;
  readonly dropRate: string;
  readonly priority: 'top' | 'spiral-hilt' | 'standard';
}

export interface ForgeDeepSearchDoc {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly category: string;
  readonly tab: NavTabId;
  readonly stopId: string;
  readonly keywords: string;
}

// ============================================================================
// PART 1: EXACT MATERIAL COMBINATION MATRICES (BLADE.SYD / SHIELD.SYD / ARMOR.SYD)
// ============================================================================

export const BLADE_MATERIALS: readonly BladeMaterial[] = [
  'Bronze',
  'Iron',
  'Hagane',
  'Silver',
  'Damascus',
] as const;

export const SHIELD_MATERIALS: readonly ShieldMaterial[] = [
  'Wood',
  'Bronze',
  'Iron',
  'Hagane',
  'Silver',
  'Damascus',
] as const;

export const ARMOR_MATERIALS: readonly ArmorMaterial[] = [
  'Leather',
  'Bronze',
  'Iron',
  'Hagane',
  'Silver',
  'Damascus',
] as const;

export const BLADE_DOMINANCE_ORDER: readonly BladeClassRankKey[] = [
  'Heavy Mace',
  'Polearm',
  'Great Axe',
  'Great Sword',
  'Crossbow',
  'Axe / Mace',
  'Sword',
  'Staff',
  'Dagger',
] as const;

export const ARMOR_DOMINANCE_ORDER: readonly ArmorSlotKey[] = [
  'Leg',
  'Arm',
  'Body',
  'Helm',
] as const;

const BLADE_TIER_VALUE: Record<BladeMaterial, number> = {
  Bronze: 1,
  Iron: 2,
  Hagane: 3,
  Silver: 4,
  Damascus: 5,
};

const SHIELD_TIER_VALUE: Record<ShieldMaterial, number> = {
  Wood: 0,
  Bronze: 1,
  Iron: 2,
  Hagane: 3,
  Silver: 4,
  Damascus: 5,
};

const ARMOR_TIER_VALUE: Record<ArmorMaterial, number> = {
  Leather: 0,
  Bronze: 1,
  Iron: 2,
  Hagane: 3,
  Silver: 4,
  Damascus: 5,
};

export interface BladeDamascusFluke {
  readonly slot1Class: BladeClassRankKey;
  readonly slot1Mat: BladeMaterial;
  readonly slot2Class: BladeClassRankKey;
  readonly slot2Mat: BladeMaterial;
}

/**
 * Exact 8 strictly Slot-1 + Slot-2 ordered cross-type Blade -> Damascus recipes
 * extracted from \MENU\BLADE.SYD (JTilton Combinations Guide v1.1).
 */
export const BLADE_DAMASCUS_FLUKES: readonly BladeDamascusFluke[] = [
  { slot1Class: 'Axe / Mace', slot1Mat: 'Hagane', slot2Class: 'Polearm', slot2Mat: 'Silver' },
  { slot1Class: 'Axe / Mace', slot1Mat: 'Silver', slot2Class: 'Staff', slot2Mat: 'Hagane' },
  { slot1Class: 'Polearm', slot1Mat: 'Silver', slot2Class: 'Dagger', slot2Mat: 'Hagane' },
  { slot1Class: 'Dagger', slot1Mat: 'Hagane', slot2Class: 'Staff', slot2Mat: 'Silver' },
  { slot1Class: 'Crossbow', slot1Mat: 'Hagane', slot2Class: 'Great Sword', slot2Mat: 'Silver' },
  { slot1Class: 'Great Axe', slot1Mat: 'Silver', slot2Class: 'Crossbow', slot2Mat: 'Hagane' },
  { slot1Class: 'Great Sword', slot1Mat: 'Silver', slot2Class: 'Polearm', slot2Mat: 'Iron' },
  { slot1Class: 'Staff', slot1Mat: 'Iron', slot2Class: 'Great Axe', slot2Mat: 'Silver' },
] as const;

function earliestWorkshopForMaterials(materials: readonly string[]): string {
  const set = new Set(materials);
  const hasPrecious = set.has('Silver') || set.has('Damascus');
  const hasNonPrecious =
    set.has('Wood') ||
    set.has('Leather') ||
    set.has('Bronze') ||
    set.has('Iron') ||
    set.has('Hagane');

  if (hasPrecious && hasNonPrecious) {
    return 'Godhands (New Game+ — Undercity West)';
  }
  if (hasPrecious) {
    return 'Metal Works (Town Center East) or Godhands (New Game+)';
  }
  if (set.size === 1 && set.has('Bronze')) {
    return 'Any Workshop except Metal Works (Work of Art, Magic Hammer, Keane’s Crafts, Junction Point, or Godhands)';
  }
  const onlyWlb = [...set].every((m) => m === 'Wood' || m === 'Leather' || m === 'Bronze');
  if (onlyWlb) return 'Work of Art (Catacombs), Junction Point, or Godhands';
  const onlyBi = [...set].every((m) => m === 'Bronze' || m === 'Iron');
  if (onlyBi) return 'The Magic Hammer (Town Center West), Keane’s Crafts, Junction Point, or Godhands';
  const onlyBih = [...set].every((m) => m === 'Bronze' || m === 'Iron' || m === 'Hagane');
  if (onlyBih) return 'Keane’s Crafts (The Keep), Junction Point, or Godhands';
  return 'Junction Point (Town Center East — Cattleya Sigil) or Godhands';
}

export function simulateBladeMaterialCombine(
  slot1Class: BladeClassRankKey,
  slot1Mat: BladeMaterial,
  slot2Class: BladeClassRankKey,
  slot2Mat: BladeMaterial,
): MaterialCombineResult<BladeMaterial> {
  const workshop = earliestWorkshopForMaterials([slot1Mat, slot2Mat]);
  const maxInputTier = Math.max(BLADE_TIER_VALUE[slot1Mat], BLADE_TIER_VALUE[slot2Mat]);

  // Same weapon class rules (\MENU\BLADE.SYD)
  if (slot1Class === slot2Class) {
    let result: BladeMaterial;
    let explanation: string;
    if (slot1Mat === slot2Mat) {
      result = slot1Mat;
      explanation = `Two ${slot1Mat} ${slot1Class} blades stay ${slot1Mat}.`;
    } else if (
      (slot1Mat === 'Bronze' && slot2Mat === 'Iron') ||
      (slot1Mat === 'Iron' && slot2Mat === 'Bronze')
    ) {
      result = 'Hagane';
      explanation = 'Bronze + Iron of the same weapon class upgrades to Hagane in either slot order.';
    } else if (
      (slot1Mat === 'Silver' && slot2Mat === 'Damascus') ||
      (slot1Mat === 'Damascus' && slot2Mat === 'Silver')
    ) {
      result = 'Silver';
      explanation =
        'Warning: combining Silver + Damascus of the same weapon class downgrades Damascus into Silver! Only Damascus + Damascus stays Damascus.';
    } else {
      result = 'Hagane';
      explanation =
        'All other mixed-material same-class blade pairs settle at Hagane (same-class combining can never create Silver or Damascus).';
    }

    const outTier = BLADE_TIER_VALUE[result];
    const outcome =
      outTier > maxInputTier ? 'upgrade' : outTier < maxInputTier ? 'downgrade' : 'preserved';
    return {
      resultMaterial: result,
      resultCategoryLabel: slot1Class,
      outcome,
      requiredWorkshop: workshop,
      explanation,
    };
  }

  // Check exact 8 strictly ordered Cross-Type Blade -> Damascus recipes
  const exactFluke = BLADE_DAMASCUS_FLUKES.find(
    (f) =>
      f.slot1Class === slot1Class &&
      f.slot1Mat === slot1Mat &&
      f.slot2Class === slot2Class &&
      f.slot2Mat === slot2Mat,
  );
  if (exactFluke) {
    return {
      resultMaterial: 'Damascus',
      resultCategoryLabel: `Cross-Type (${slot1Class} + ${slot2Class})`,
      outcome: 'upgrade',
      requiredWorkshop: workshop,
      explanation: `Exact Godhands Damascus recipe! Placing ${slot1Mat} ${slot1Class} in Slot 1 and ${slot2Mat} ${slot2Class} in Slot 2 upgrades straight to Damascus (slot order is strictly required).`,
    };
  }

  // Detect reversed fluke to warn the player clearly
  const reversedFluke = BLADE_DAMASCUS_FLUKES.find(
    (f) =>
      f.slot1Class === slot2Class &&
      f.slot1Mat === slot2Mat &&
      f.slot2Class === slot1Class &&
      f.slot2Mat === slot1Mat,
  );

  // Single non-Damascus cross-type exception in \MENU\BLADE.SYD (JTilton Section 6.2):
  // Iron Polearm (Slot 1) + Silver Great Sword (Slot 2) produces Silver instead of Polearm's Iron!
  if (
    slot1Class === 'Polearm' &&
    slot1Mat === 'Iron' &&
    slot2Class === 'Great Sword' &&
    slot2Mat === 'Silver'
  ) {
    return {
      resultMaterial: 'Silver',
      resultCategoryLabel: `Cross-Type (${slot1Class} + ${slot2Class})`,
      outcome: 'preserved',
      requiredWorkshop: workshop,
      explanation:
        'Reversed slot order warning! Swap Slot 1 and Slot 2 (Silver Great Sword in Slot 1 + Iron Polearm in Slot 2) to upgrade straight to Damascus. In this reversed order, a special rule preserves Silver instead of dropping to Iron.',
    };
  }

  // Standard Cross-Type Blade Dominance (lower index = higher dominance)
  const rank1 = BLADE_DOMINANCE_ORDER.indexOf(slot1Class);
  const rank2 = BLADE_DOMINANCE_ORDER.indexOf(slot2Class);
  const winnerClass = rank1 < rank2 ? slot1Class : slot2Class;
  const winnerRank = Math.min(rank1, rank2) + 1;
  const result = rank1 < rank2 ? slot1Mat : slot2Mat;
  const outTier = BLADE_TIER_VALUE[result];
  const outcome =
    outTier > maxInputTier ? 'upgrade' : outTier < maxInputTier ? 'downgrade' : 'preserved';

  const explanation = reversedFluke
    ? `Reversed slot order warning! Swap Slot 1 and Slot 2 (${slot2Mat} ${slot2Class} in Slot 1 + ${slot1Mat} ${slot1Class} in Slot 2) to upgrade to Damascus. In this order, ${winnerClass} (Dominance #${winnerRank}) simply keeps its ${result} material.`
    : `${winnerClass} outranks ${rank1 < rank2 ? slot2Class : slot1Class} (Dominance #${winnerRank}), so the result inherits ${winnerClass}’s ${result} material.`;

  return {
    resultMaterial: result,
    resultCategoryLabel: `Cross-Type (${slot1Class} + ${slot2Class})`,
    outcome,
    requiredWorkshop: workshop,
    explanation,
  };
}

/**
 * Exact 6x6 Shield Material Matrix (\MENU\SHIELD.SYD, JTilton Section 5.2).
 * Indexed as SHIELD_MATERIAL_MATRIX[slot1][slot2].
 */
export const SHIELD_MATERIAL_MATRIX: Readonly<
  Record<ShieldMaterial, Readonly<Record<ShieldMaterial, ShieldMaterial>>>
> = {
  Wood: {
    Wood: 'Wood',
    Bronze: 'Bronze',
    Iron: 'Iron',
    Hagane: 'Hagane',
    Silver: 'Silver',
    Damascus: 'Damascus',
  },
  Bronze: {
    Wood: 'Bronze',
    Bronze: 'Bronze',
    Iron: 'Hagane',
    Hagane: 'Silver', // Strict slot order! Bronze (Slot 1) + Hagane (Slot 2) = +Silver!
    Silver: 'Bronze',
    Damascus: 'Hagane',
  },
  Iron: {
    Wood: 'Iron',
    Bronze: 'Hagane',
    Iron: 'Iron',
    Hagane: 'Hagane',
    Silver: 'Iron',
    Damascus: 'Hagane',
  },
  Hagane: {
    Wood: 'Hagane',
    Bronze: 'Hagane',
    Iron: 'Hagane',
    Hagane: 'Hagane',
    Silver: 'Hagane',
    Damascus: 'Hagane',
  },
  Silver: {
    Wood: 'Silver',
    Bronze: 'Bronze',
    Iron: 'Iron',
    Hagane: 'Hagane',
    Silver: 'Silver',
    Damascus: 'Silver',
  },
  Damascus: {
    Wood: 'Damascus',
    Bronze: 'Hagane',
    Iron: 'Hagane',
    Hagane: 'Hagane',
    Silver: 'Silver',
    Damascus: 'Damascus',
  },
} as const;

export function simulateShieldMaterialCombine(
  slot1Mat: ShieldMaterial,
  slot2Mat: ShieldMaterial,
): MaterialCombineResult<ShieldMaterial> {
  const result = SHIELD_MATERIAL_MATRIX[slot1Mat][slot2Mat];
  const workshop = earliestWorkshopForMaterials([slot1Mat, slot2Mat]);
  const maxInputTier = Math.max(SHIELD_TIER_VALUE[slot1Mat], SHIELD_TIER_VALUE[slot2Mat]);
  const outTier = SHIELD_TIER_VALUE[result];
  const outcome =
    outTier > maxInputTier ? 'upgrade' : outTier < maxInputTier ? 'downgrade' : 'preserved';

  let explanation: string;
  if (slot1Mat === 'Bronze' && slot2Mat === 'Hagane') {
    explanation =
      'Special Shield upgrade! Bronze in Slot 1 + Hagane in Slot 2 upgrades to Silver (reversing the slots gives Hagane instead).';
  } else if (slot1Mat === 'Hagane' && slot2Mat === 'Bronze') {
    explanation =
      'Hagane (Slot 1) + Bronze (Slot 2) stays Hagane. Swap them (Bronze in Slot 1 + Hagane in Slot 2) if you want Silver!';
  } else if (
    (slot1Mat === 'Bronze' && slot2Mat === 'Iron') ||
    (slot1Mat === 'Iron' && slot2Mat === 'Bronze')
  ) {
    explanation = 'Bronze + Iron shields upgrade to Hagane in either slot order.';
  } else if (
    (slot1Mat === 'Wood' && slot2Mat === 'Damascus') ||
    (slot1Mat === 'Damascus' && slot2Mat === 'Wood')
  ) {
    explanation =
      'Key Damascus Shield rule! Wood + Damascus preserves Damascus in either slot order (requires Godhands in New Game+), letting you climb cheap Wood shields into a Damascus Dread Shield.';
  } else if (slot1Mat === 'Damascus' && slot2Mat === 'Damascus') {
    explanation = 'Damascus + Damascus preserves Damascus (usable at Metal Works in Playthrough 1).';
  } else if (outcome === 'downgrade') {
    explanation = `Warning: ${slot1Mat} + ${slot2Mat} shields downgrade to ${result}. Remember there is NO lower-metal recipe to forge a Damascus Shield — only Wood + Damascus or Damascus + Damascus works.`;
  } else {
    explanation = `${slot1Mat} + ${slot2Mat} shields produce ${result}.`;
  }

  return {
    resultMaterial: result,
    resultCategoryLabel: 'Shield',
    outcome,
    requiredWorkshop: workshop,
    explanation,
  };
}

/**
 * Exact Cross-Slot Armor Morph Table (JTilton Table 7.1, for standard tiers Lv. 5-16).
 */
export const ARMOR_MORPH_TABLE: Readonly<Record<string, ArmorSlotKey>> = {
  'Helm+Body': 'Leg',
  'Body+Helm': 'Leg',
  'Helm+Leg': 'Arm',
  'Leg+Helm': 'Arm',
  'Helm+Arm': 'Body',
  'Arm+Helm': 'Body',
  'Body+Leg': 'Arm',
  'Leg+Body': 'Arm',
  'Body+Arm': 'Helm',
  'Arm+Body': 'Helm',
  'Leg+Arm': 'Helm',
  'Arm+Leg': 'Helm',
} as const;

export interface ArmorUpgradeRecipe {
  readonly slot1: ArmorSlotKey;
  readonly slot1Mat: ArmorMaterial;
  readonly slot2: ArmorSlotKey;
  readonly slot2Mat: ArmorMaterial;
  readonly resultMat: 'Silver' | 'Damascus';
  readonly eitherOrder: boolean;
}

export const ARMOR_UPGRADE_RECIPES: readonly ArmorUpgradeRecipe[] = [
  { slot1: 'Helm', slot1Mat: 'Leather', slot2: 'Arm', slot2Mat: 'Hagane', resultMat: 'Silver', eitherOrder: true },
  { slot1: 'Helm', slot1Mat: 'Silver', slot2: 'Leg', slot2Mat: 'Leather', resultMat: 'Damascus', eitherOrder: false },
  { slot1: 'Body', slot1Mat: 'Leather', slot2: 'Helm', slot2Mat: 'Silver', resultMat: 'Damascus', eitherOrder: false },
  { slot1: 'Leg', slot1Mat: 'Silver', slot2: 'Body', slot2Mat: 'Hagane', resultMat: 'Damascus', eitherOrder: false },
  { slot1: 'Leg', slot1Mat: 'Hagane', slot2: 'Leg', slot2Mat: 'Silver', resultMat: 'Damascus', eitherOrder: false },
] as const;

const ARMOR_CODE_TO_MAT: Readonly<Record<string, ArmorMaterial>> = {
  L: 'Leather',
  B: 'Bronze',
  I: 'Iron',
  H: 'Hagane',
  S: 'Silver',
  D: 'Damascus',
};

/**
 * Exact 24x24 Armor Material Table extracted verbatim from \MENU\ARMOR.SYD
 * (JTilton Combinations Guide v1.1, Section 4.2).
 *
 * Indexed as ARMOR_SYD_ROWS[slot2][slot2Mat][slot1] = 6-char string over slot1Mat order
 * (L, B, I, H, S, D), preserving the exact visual layout of JTilton Section 4.2.
 */
const ARMOR_SYD_ROWS: Readonly<
  Record<ArmorSlotKey, Readonly<Record<ArmorMaterial, Readonly<Record<ArmorSlotKey, string>>>>>
> = {
  Helm: {
    Leather:  { Helm: 'LBHHHH', Body: 'LBIHSD', Leg: 'LBIHSD', Arm: 'LBISSD' },
    Bronze:   { Helm: 'BBHHHH', Body: 'BBIHSD', Leg: 'BBIHSD', Arm: 'BBIHSD' },
    Iron:     { Helm: 'HHIHHI', Body: 'IBIHSD', Leg: 'IBIHSD', Arm: 'IBIHSD' },
    Hagane:   { Helm: 'HHHHHH', Body: 'BBIHSD', Leg: 'BBIHSD', Arm: 'BBIHSD' },
    Silver:   { Helm: 'HHHHSH', Body: 'DBIHSD', Leg: 'BBIHSD', Arm: 'BBIHSD' },
    Damascus: { Helm: 'HHIHHD', Body: 'BBIHSD', Leg: 'BBIHSD', Arm: 'BBIHSD' },
  },
  Body: {
    Leather:  { Helm: 'LBBBBB', Body: 'LBHHHH', Leg: 'LBIHSD', Arm: 'LBIHSD' },
    Bronze:   { Helm: 'BBBBBB', Body: 'BBHHHH', Leg: 'BBIHSD', Arm: 'BBIHSD' },
    Iron:     { Helm: 'BIIIII', Body: 'HHIHHH', Leg: 'IBIHSD', Arm: 'IBIHSD' },
    Hagane:   { Helm: 'HHHHHH', Body: 'HHHHIH', Leg: 'BBIHDD', Arm: 'BBIHSD' },
    Silver:   { Helm: 'SSSSSS', Body: 'HHHISH', Leg: 'BBIHSD', Arm: 'BBIHSD' },
    Damascus: { Helm: 'DDDDDD', Body: 'HHHHHD', Leg: 'BBIHSD', Arm: 'BBIHSD' },
  },
  Leg: {
    Leather:  { Helm: 'LBBBDB', Body: 'LBBBBB', Leg: 'LBHHHH', Arm: 'LBBBBS' },
    Bronze:   { Helm: 'BBBBBB', Body: 'BBBBBB', Leg: 'BBHHHH', Arm: 'BBBBBB' },
    Iron:     { Helm: 'BIIIII', Body: 'BIIIII', Leg: 'HHIHHH', Arm: 'BIIIII' },
    Hagane:   { Helm: 'HHHHHH', Body: 'HHHHHH', Leg: 'HHHHSH', Arm: 'HHHHHH' },
    Silver:   { Helm: 'SSSSSS', Body: 'SSSSSS', Leg: 'HHHDSH', Arm: 'SSSSSS' },
    Damascus: { Helm: 'DDDDDD', Body: 'DDDDDD', Leg: 'HHHHHD', Arm: 'DDDDDD' },
  },
  Arm: {
    Leather:  { Helm: 'LBBBBB', Body: 'LBBBBB', Leg: 'LBIHSD', Arm: 'LBHBHH' },
    Bronze:   { Helm: 'BBBBBB', Body: 'BBBBBB', Leg: 'BBIHSD', Arm: 'BBHHHH' },
    Iron:     { Helm: 'BIIIII', Body: 'BIIIII', Leg: 'IBIHSD', Arm: 'HHIHHH' },
    Hagane:   { Helm: 'SHHHHH', Body: 'HHHHHH', Leg: 'BBIHSD', Arm: 'HHHHHH' },
    Silver:   { Helm: 'SSSSSS', Body: 'SSSSSS', Leg: 'BBIHSD', Arm: 'HHHHSH' },
    Damascus: { Helm: 'DDDDDD', Body: 'DDDDDD', Leg: 'SBIHSD', Arm: 'HHIHHD' },
  },
};

export function simulateArmorMaterialCombine(
  slot1: ArmorSlotKey,
  slot1Mat: ArmorMaterial,
  slot2: ArmorSlotKey,
  slot2Mat: ArmorMaterial,
): MaterialCombineResult<ArmorMaterial> {
  const workshop = earliestWorkshopForMaterials([slot1Mat, slot2Mat]);
  const m1Idx = ARMOR_MATERIALS.indexOf(slot1Mat);
  const code = ARMOR_SYD_ROWS[slot2][slot2Mat][slot1][m1Idx];
  const result = ARMOR_CODE_TO_MAT[code];
  const maxInputTier = Math.max(ARMOR_TIER_VALUE[slot1Mat], ARMOR_TIER_VALUE[slot2Mat]);
  const outTier = ARMOR_TIER_VALUE[result];
  const outcome =
    outTier > maxInputTier ? 'upgrade' : outTier < maxInputTier ? 'downgrade' : 'preserved';

  const morphSlot: ArmorSlotKey | null =
    slot1 === slot2 ? null : ARMOR_MORPH_TABLE[`${slot1}+${slot2}`] ?? null;
  const resultCategoryLabel =
    slot1 === slot2
      ? `${slot1} Armor`
      : `${slot1}/${slot2} Armor (equal level → ${morphSlot})`;

  let explanation: string;

  if (
    (slot1 === 'Helm' && slot1Mat === 'Leather' && slot2 === 'Arm' && slot2Mat === 'Hagane') ||
    (slot1 === 'Arm' && slot1Mat === 'Hagane' && slot2 === 'Helm' && slot2Mat === 'Leather')
  ) {
    explanation =
      'Prerequisite Silver Armor recipe! Leather Helm + Hagane Arm upgrades to Silver in EITHER slot order (equal-level pieces morph into Body; mismatched levels keep the higher-level slot). Craftable at Junction Point in Playthrough 1 — then use Godhands in New Game+ to forge Damascus!';
  } else if (
    ARMOR_UPGRADE_RECIPES.some(
      (r) =>
        r.resultMat === 'Damascus' &&
        r.slot1 === slot1 &&
        r.slot1Mat === slot1Mat &&
        r.slot2 === slot2 &&
        r.slot2Mat === slot2Mat,
    )
  ) {
    explanation = `Exact Godhands Damascus Armor recipe! ${slot1Mat} ${slot1} (Slot 1) + ${slot2Mat} ${slot2} (Slot 2) upgrades straight to Damascus (strict slot order required).`;
  } else if (
    ARMOR_UPGRADE_RECIPES.some(
      (r) =>
        r.resultMat === 'Damascus' &&
        r.slot1 === slot2 &&
        r.slot1Mat === slot2Mat &&
        r.slot2 === slot1 &&
        r.slot2Mat === slot1Mat,
    )
  ) {
    explanation = `Reversed slot order warning! Swap Slot 1 and Slot 2 (${slot2Mat} ${slot2} in Slot 1 + ${slot1Mat} ${slot1} in Slot 2) to upgrade to Damascus. In this reversed order, the forge drops down to ${result}!`;
  } else if (
    (slot1 === 'Leg' && slot1Mat === 'Leather' && slot2 === 'Arm' && slot2Mat === 'Damascus') ||
    (slot1 === 'Arm' && slot1Mat === 'Damascus' && slot2 === 'Leg' && slot2Mat === 'Leather')
  ) {
    explanation =
      'Special Armor downgrade: combining Leather Leg + Damascus Arm drops Damascus to Silver in either slot order.';
  } else if (slot1 === slot2) {
    if (slot1Mat === slot2Mat) {
      explanation = `Two ${slot1Mat} ${slot1} pieces stay ${slot1Mat}.`;
    } else if (
      (slot1Mat === 'Silver' && slot2Mat === 'Damascus') ||
      (slot1Mat === 'Damascus' && slot2Mat === 'Silver')
    ) {
      explanation =
        'Downgrade trap! Combining Silver + Damascus in the same armor slot drops BOTH down to Hagane.';
    } else if (
      (slot1Mat === 'Leather' && slot2Mat === 'Silver') ||
      (slot1Mat === 'Silver' && slot2Mat === 'Leather')
    ) {
      explanation =
        'Silver-destroying trap! Combining Leather + Silver in the same armor slot downgrades Silver to Hagane.';
    } else if (
      slot1 === 'Body' &&
      ((slot1Mat === 'Hagane' && slot2Mat === 'Silver') ||
        (slot1Mat === 'Silver' && slot2Mat === 'Hagane'))
    ) {
      explanation = 'Downgrade trap! Hagane Body + Silver Body drops all the way down to Iron.';
    } else if (slot1 === 'Arm' && slot1Mat === 'Iron' && slot2Mat === 'Damascus') {
      explanation =
        'Downgrade trap! Iron Arm (Slot 1) + Damascus Arm (Slot 2) drops all the way to Iron (swapping to Damascus Arm in Slot 1 gives Hagane).';
    } else if (slot1 === 'Arm' && slot1Mat === 'Hagane' && slot2Mat === 'Leather') {
      explanation =
        'Downgrade trap! Hagane Arm (Slot 1) + Leather Arm (Slot 2) drops to Bronze (swapping to Leather Arm in Slot 1 gives Hagane).';
    } else if (outcome === 'upgrade') {
      explanation = `${slot1Mat} + ${slot2Mat} ${slot1} upgrades to ${result} in either slot order.`;
    } else {
      explanation = `Combining ${slot1Mat} ${slot1} (Slot 1) + ${slot2Mat} ${slot2} (Slot 2) produces ${result} ${slot1}.`;
    }
  } else if (slot1Mat === 'Leather' && slot2Mat === 'Leather') {
    explanation = `Leather + Leather always stays Leather! Because Leather has zero cross-slot dominance against metals, Leather + Leather is the ONLY way to climb to Leather Hoplite Armor.`;
  } else if (slot1Mat === 'Leather' || slot2Mat === 'Leather') {
    explanation = `Leather never dominates cross-slot combinations: ${slot1Mat} ${slot1} (Slot 1) + ${slot2Mat} ${slot2} (Slot 2) outputs ${result}. To keep Leather for Hoplite Armor, combine Leather + Leather only!`;
  } else {
    const rank1 = ARMOR_DOMINANCE_ORDER.indexOf(slot1);
    const rank2 = ARMOR_DOMINANCE_ORDER.indexOf(slot2);
    const winnerSlot = rank1 < rank2 ? slot1 : slot2;
    const winnerRank = Math.min(rank1, rank2) + 1;
    explanation = `${winnerSlot} outranks ${rank1 < rank2 ? slot2 : slot1} (Dominance #${winnerRank}: Leg > Arm > Body > Helm), so the result inherits ${winnerSlot}’s ${result} material. Equal-level ${slot1} + ${slot2} morphs into ${morphSlot}; mismatched levels keep the higher-level piece’s slot.`;
  }

  return {
    resultMaterial: result,
    resultCategoryLabel,
    outcome,
    requiredWorkshop: workshop,
    explanation,
  };
}

// ============================================================================
// PART 2: ALL 10 WEAPON CLASSES — ULTIMATE BLADE LADDERS
// ============================================================================

export const ULTIMATE_BLADE_LADDERS: readonly BladeLadderEntry[] = [
  {
    id: 'bl-dagger',
    weaponClass: 'Dagger',
    dominanceRank: 9,
    ultimateBlade: 'Jamadhar',
    forgeable: true,
    finalChain: 'Hatchet + Kris → Khukuri → + Hatchet → Baselard → ×2 → Stiletto → ×2 → Jamadhar',
    acquisitionNote:
      'Lowest dominance rank (#9): combine a Damascus Rhomphaia or Damascus Holy Win (Slot 1) with any Dagger (Slot 2) at Godhands to convert it straight to Damascus!',
  },
  {
    id: 'bl-sword',
    weaponClass: 'One-Handed Sword',
    dominanceRank: 7,
    ultimateBlade: 'Rhomphaia (35 STR in Damascus)',
    forgeable: false,
    forgeCapBlade: 'Wakizashi',
    finalChain: 'Forge cap: Falchion + Shotel → Khora → ×2 → Khopesh → ×2 → Wakizashi (Rhomphaia cannot be forged)',
    acquisitionNote:
      'Drop-only from Dark Crusaders in 8 Iron Maiden B2 rooms when entering at 149 HP or less (Damascus: Pinaka in The Mind Burns at ~3.9% (10/255), Ascalon in The Spider at ~3.1% (8/255)). Slot-1 Damascus Rhomphaia converts Staves and Daggers to Damascus.',
  },
  {
    id: 'bl-gsword',
    weaponClass: 'Great Sword (Two-Handed)',
    dominanceRank: 4,
    ultimateBlade: 'Holy Win — "Excalibur" (43 STR = 35 base + 8 Damascus)',
    forgeable: false,
    forgeCapBlade: 'Rune Blade',
    finalChain: 'Forge cap: Claymore + Schiavona → Bastard Sword → ×2 → Nodachi → ×2 → Rune Blade (Holy Win cannot be forged)',
    acquisitionNote:
      'Drop-only from Last Crusader in Iron Maiden B2 (Tormentum Insomniae, enter at 149 HP or less) at 3/255 (~1.2%) with a 3-gem Spiral Hilt, Arturos Gem, and Berial Blackpearl. Slot-1 Damascus Holy Win converts Crossbow, Axe/Mace, Sword, Staff, and Dagger in Slot 2 to Damascus!',
  },
  {
    id: 'bl-axe',
    weaponClass: 'One-Handed Axe',
    dominanceRank: 6,
    ultimateBlade: 'Crescent',
    forgeable: true,
    finalChain: 'Tabarzin + Chamkaq → Tabar → ×2 → Bullova → ×2 → Crescent',
    acquisitionNote:
      'Farm Damascus Tabars in Temple of Kiltia during Playthrough 1 — four Damascus Tabars forge directly into a Damascus Crescent at Metal Works.',
  },
  {
    id: 'bl-mace',
    weaponClass: 'One-Handed Mace',
    dominanceRank: 6,
    ultimateBlade: 'War Maul',
    forgeable: true,
    finalChain: 'Footman’s Mace (One-Handed) + Morning Star → War Hammer → ×2 → Bec de Corbin → ×2 → War Maul',
    acquisitionNote:
      'Shares Dominance Rank #6 with One-Handed Axes (and shares one Break Art set with them).',
  },
  {
    id: 'bl-gaxe',
    weaponClass: 'Great Axe (Two-Handed)',
    dominanceRank: 3,
    ultimateBlade: 'Halberd',
    forgeable: true,
    finalChain: 'Large Crescent + Sabre Halberd → Balbriggan → + Sabre Halberd → Double Blade → ×2 → Halberd',
    acquisitionNote:
      'Note: Halberd is the ultimate Great Axe (not Polearm). Balalaika chest in Iron Maiden B1 (The Branks) hands you a Hagane Double Blade right away.',
  },
  {
    id: 'bl-staff',
    weaponClass: 'Staff',
    dominanceRank: 8,
    ultimateBlade: 'Sage’s Cane',
    forgeable: true,
    finalChain: 'Clergy Rod + Summoner Baton → Shamanic Staff → + Summoner Baton → Bishop’s Crosier → ×2 → Sage’s Cane',
    acquisitionNote:
      'High INT bonus (33 INT in Damascus) for endgame Warlock spells; pairs with an Elephant or Bhuj Type 3-gem grip (or +8 INT Grimoire Grip), a Hellraiser gem, and elemental gems for huge magic damage.',
  },
  {
    id: 'bl-hmace',
    weaponClass: 'Heavy Mace (Two-Handed)',
    dominanceRank: 1,
    ultimateBlade: 'Destroyer (36 base STR) & Hand of Light (drop-only)',
    forgeable: true,
    finalChain: 'Sabre Mace + Footman’s Mace (Two-Handed) → Gloomwing → + Footman’s Mace (Two-Handed) → Mjolnir → ×2 → Griever → ×2 → Destroyer',
    acquisitionNote:
      'Destroyer has the highest base STR of any forgeable blade. Hand of Light is drop-only in Iron or Hagane (Minotaur Time Trial / Minotaur Zombie / Minotaur Lord) — because Heavy Mace is Dominance #1, a Damascus or Silver Hand of Light is impossible!',
  },
  {
    id: 'bl-polearm',
    weaponClass: 'Polearm',
    dominanceRank: 2,
    ultimateBlade: 'Brandestoc (41 STR in Damascus)',
    forgeable: true,
    finalChain: 'Boar Spear + Fauchard → Voulge → + Fauchard → Pole Axe → ×2 → Bardysh → ×2 → Brandestoc',
    acquisitionNote:
      'Keep the Damascus Voulge ("White Cargo") from Abandoned Mines B1 (Mining Regrets) to skip multiple early Damascus forging steps.',
  },
  {
    id: 'bl-crossbow',
    weaponClass: 'Crossbow (Two-Handed)',
    dominanceRank: 5,
    ultimateBlade: 'Arbalest',
    forgeable: true,
    finalChain: 'Target Bow + Windlass → Cranequin → + Windlass → Lug Crossbow → ×2 → Siege Bow → ×2 → Arbalest',
    acquisitionNote:
      'Farm Damascus Lug Crossbows in Limestone Quarry (Playthrough 1) — four Damascus Lug Crossbows combine directly into a Damascus Arbalest at Metal Works. Remember Crossbows earn half PP% and remove your shield.',
  },
];

// ============================================================================
// PART 3: SHORTEST DREAD SHIELD, DREAD ARMOR & HOPLITE ROUTES
// ============================================================================

export const ULTIMATE_DEFENSE_ROUTES: readonly DefenseRouteEntry[] = [
  {
    id: 'def-dread-shield',
    title: 'Shortest Damascus Dread Shield Path (16-Tier Ladder)',
    badge: 'GODHANDS',
    ladder:
      'Pelta (2) + Targe (3) → Quad (4) → Circle (5) → Tower (6) → Spiked (7) → Round (8) → Kite (9) → Casserole (10) → Heater (11) → Oval (12) → Knight (13) → Hoplite (14) → ×2 → Jazeraint (15) → ×2 → Dread Shield (16)',
    shortestPath:
      'Loot Damascus Circle Shields (such as Wine Cellar — The Gallows Chest #2 on revisit with Stock Sigil). At Godhands, combine Damascus Circle + Wood Spiked → Damascus Round, then pair every Damascus step with matching Wood shields (Wood + Damascus always stays Damascus!) up to 2× Damascus Jazeraint → Damascus Dread Shield.',
    keyWarning:
      'No lower-metal shield combination creates Damascus — NEVER combine a Damascus Shield with Bronze, Iron, Hagane, or Silver, or it will downgrade!',
  },
  {
    id: 'def-dread-armor',
    title: 'Shortest Damascus Dread Armor Path (All 4 Slots)',
    badge: 'GODHANDS',
    ladder:
      'Helm: Close Helm + Burgonet → Hoplite → Jazeraint → Dread | Body: Brigandine + Plate Mail → Fluted → Hoplite → Jazeraint → Dread | Legs: Missaglia ×2 → Plate → Fluted → Hoplite → Jazeraint → Dread | Arms: Tilt Glove ×2 → Freiturnier → (+ Rondanche) Fluted → Hoplite → Jazeraint → Dread',
    shortestPath:
      'Farm Hagane and Silver Missaglia, Tilt Gloves, and Fluted Armor from New Game+ Liches and Deaths (Undercity West — Bite the Master’s Wounds right outside Godhands also drops Damascus Freiturnier, Poleyn, Rondanche, Armet, and Brigandine at ~3.1% (8/255)!). Key shortcut: Hagane Plate Leggings (Slot 1) + Silver Fluted Leggings (Slot 2) → Damascus Hoplite Leggings; then morph Damascus Leg + Silver Glove → Damascus Helm, or Silver Plate Leggings (Slot 1) + Hagane Fluted Armor (Slot 2) → Damascus Fluted Armor.',
    keyWarning:
      'Dread and Jazeraint armor/shields NEVER drop from any enemy — they can only be crafted in a Workshop. Never combine Silver + Damascus in the same armor slot (it drops to Hagane!).',
  },
  {
    id: 'def-hoplite-int',
    title: 'Best Magic-Defense Set: Leather Hoplite Armor + Wood Hoplite Shield (+29 INT!)',
    badge: '+29 INT MAGIC DEF',
    ladder:
      'Full 6-piece Leather Hoplite (Helm 20 + Body 27 + Legs 22 + 2× Gloves 40 = 109 INT) + Wood Hoplite Shield (30 INT) = 139 INT vs. full Damascus Dread (87 + 23 = 110 INT) → +29 INT advantage (+25 INT if counting only 1 glove)',
    shortestPath:
      'Leather has zero cross-slot dominance against metals (combining Leather with non-Leather armor turns it Bronze or Iron), so build Leather Hoplite Armor strictly from Leather + Leather combinations (at Work of Art, Junction Point, or Godhands) and Wood Hoplite Shield strictly from Wood + Wood shields!',
    keyWarning:
      'The Hoplite chests in Iron Maiden B2 (Lead Sprinkler, Squassation) and B3 (Saint Elmo’s Belt, Dunking the Witch) are ALL Hagane — neither Wood + Hagane nor Leather + Hagane keeps Wood or Leather, so you cannot downgrade those chest pieces!',
  },
  {
    id: 'def-class-retention',
    title: 'Class & Affinity Inheritance (The 100-Max Retention Rule)',
    badge: 'TRAINING MATH',
    ladder:
      'DP & PP average between the two inputs · Non-maxed Class/Affinity stats average or can pull toward negative values · Any stat maxed at 100 ALWAYS stays 100!',
    shortestPath:
      'To build an ultimate multi-class weapon without losing trained points, train separate blades to 100 in disjoint Classes/Affinities on the 7 Training Dummies (Three-Blade / Four-Blade method) before combining them at the end.',
    keyWarning:
      'Do not chain attacks when training on a Dummy — an entire multi-hit Chain only counts as 1 hit toward Class/Affinity growth. Use fast single unchained strikes!',
  },
];

// ============================================================================
// PART 4: ALL 7 TRAINING DUMMIES & KEY COMBAT / SPELL MECHANICS
// ============================================================================

export const TRAINING_DUMMIES_DATA: readonly TrainingDummyEntry[] = [
  {
    id: 'dum-human-1',
    enemyClass: 'Human (Physical)',
    roomAndArea: 'Wine Cellar — Blackmarket of Wines',
    unlockCondition: 'Defeat Minotaur (Stop 1)',
    affinityTrained: 'Physical',
  },
  {
    id: 'dum-human-2',
    enemyClass: 'Human (5-Element Affinity Dummy)',
    roomAndArea: 'Wine Cellar — Worker’s Breakroom',
    unlockCondition: 'Defeat Tieger & Neesa (Stop 6)',
    affinityTrained: 'Head → Dark · Body → Air · Right Arm → Earth · Left Arm → Water · Legs → Fire',
  },
  {
    id: 'dum-beast',
    enemyClass: 'Beast',
    roomAndArea: 'Abandoned Mines B1 — The Dark Tunnel',
    unlockCondition: 'Defeat Grissom & Dark Crusader (Stop 4)',
    affinityTrained: 'Physical',
  },
  {
    id: 'dum-undead',
    enemyClass: 'Undead',
    roomAndArea: 'Catacombs — Hall of Sworn Revenge',
    unlockCondition: 'Enter Sanctum (Stop 2)',
    affinityTrained: 'Physical',
  },
  {
    id: 'dum-phantom',
    enemyClass: 'Phantom',
    roomAndArea: 'City Walls North — From Boy to Hero',
    unlockCondition: 'Defeat Tieger & Neesa + enter Limestone Quarry from Undercity West (replaces Blood Lizards!)',
    affinityTrained: 'Physical',
  },
  {
    id: 'dum-dragon',
    enemyClass: 'Dragon',
    roomAndArea: 'City Walls South — The Boy’s Training Room',
    unlockCondition: 'Defeat Sky Dragon (Stop 7)',
    affinityTrained: 'Physical (also prime room for 100M Grand Master Breaker streak!)',
  },
  {
    id: 'dum-evil',
    enemyClass: 'Evil (Light Affinity)',
    roomAndArea: 'Town Center East — Gharmes Walk',
    unlockCondition: 'Reach room in Act II (Stop 5)',
    affinityTrained: 'Light (dummy has 100 Dark affinity)',
  },
];

export const COMBAT_DEEP_RULES: readonly CombatDeepRule[] = [
  {
    id: 'cdr-dp-pp',
    title: 'DP (Durability) & PP (Phantom Points) Exact Swing: 50% Power Gap',
    badge: 'DAMAGE MATH',
    formula: 'Attack Modifier = floor((Class + Affinity + Type + PP% − DP_Loss%) / 4)',
    detail:
      'Full PP adds +100 effective Class/Affinity/Type (+25% Attack), while an empty 0-DP weapon subtracts −100 (−25% Attack, and −25 Defense on broken armor/shields). Keeping weapons repaired at Workshops and sheathed between fights makes a 50% total swing in attack power. Crossbows cut PP% in half.',
  },
  {
    id: 'cdr-defense-4x',
    title: 'Why Enemy Defense Weaknesses Matter 4× More Than Weapon Class',
    badge: 'BEAMUP FORMULA',
    formula: 'Attack divides (Class + Affinity + Type) by 4 · Enemy Defense does NOT divide by 4',
    detail:
      'Matching an enemy limb’s weak Weapon Type (Blunt, Edged, or Piercing) and highest Element Affinity reduces enemy Defense four times faster than raising Attack stats. Every weapon automatically uses ONLY its single highest Affinity value.',
  },
  {
    id: 'cdr-spell-slots',
    title: 'Exclusive Spell Stacking Slots & Magic Ward Warning',
    badge: 'MAGIC RULES',
    formula: 'Max 1 Stat Spell + Max 1 Equipment Spell active per target at any time',
    detail:
      'Casting Herakles, Degenerate, Enlighten, Psychodrain, Invigorate, Leadbones, or Curse overwrites any previous stat spell on that target. Likewise, Prostasia/Tarnish shares a single slot with Enchanter Fusion and Guard spells (changing equipment also cancels Prostasia). Cast Magic Ward LAST because it blocks your own Heal and Fusion spells too (clear it with a 3-MP Antidote or Restoration if needed).',
  },
  {
    id: 'cdr-manabreaker',
    title: 'Manabreaker Shield Gem Bug & Vera Item Exact Values',
    badge: 'GOTCHA',
    formula: 'Vera Root −25 · Vera Bulb −50 · Vera Tonic −75 (some guides list −150) · Vera Potion −100 RISK',
    detail:
      'Avoid socketing the Manabreaker gem into your shield: its magic-evasion effect also causes your own Shaman Heal spells to miss! High RISK lowers your Defense, which actually makes Shaman Heal restore MORE HP and raises Analyze/Unlock accuracy to ~97.7% at 100 RISK.',
  },
];

// ============================================================================
// PART 5: IRON MAIDEN B1-B3 COMPLETE KEY CHAIN, ROUTES & LOW-HP FARM TABLE
// ============================================================================

export const IRON_MAIDEN_KEY_CHAIN: readonly IronMaidenKeyStep[] = [
  {
    step: 1,
    keyOrSigil: 'No Key Needed (Early B1)',
    source: 'The Keep — The Soldier’s Bedding (South door)',
    opensDoor: 'Iron Maiden B1 — The Cage → The Cauldron (Wraith drops Mandrake Sigil & Exorcism!)',
    cycle: 'Playthrough 1+',
  },
  {
    step: 2,
    keyOrSigil: 'Tearose Sigil',
    source: 'Sky Dragon in Abandoned Mines B2 (Dining in Darkness)',
    opensDoor: 'Iron Maiden B1 — The Cauldron South door → Wooden Horse through Hanging (Chest Key from Wyvern Knight)',
    cycle: 'Playthrough 1+',
  },
  {
    step: 3,
    keyOrSigil: 'Iron Key',
    source: 'Chest in Undercity East (Weapons Not Allowed)',
    opensDoor: 'Undercity West — Crossroads of Rest South door → Path of the Children / Escapeway (required in New Game+ to reach the Gold Key; no door in Iron Maiden B1 uses the Iron Key)',
    cycle: 'Playthrough 1+',
  },
  {
    step: 4,
    keyOrSigil: 'Gold Key (+ Rood Inverse & Silver Key)',
    source: 'Chest in Undercity West (The Crumbling Market via Escapeway — Shelter from the Quake East Silver Key door)',
    opensDoor: 'The Keep North door → Forgotten Pathway (Damascus Golem → Steel Key) & Undercity West → Godhands',
    cycle: 'New Game+ Only',
  },
  {
    step: 5,
    keyOrSigil: 'Steel Key',
    source: 'Chest in Forgotten Pathway (The Fallen Knight, past Damascus Golem)',
    opensDoor: 'Iron Maiden B1 — Hanging South door → Impalement (cannot be entered on Playthrough 1)',
    cycle: 'New Game+ Only',
  },
  {
    step: 6,
    keyOrSigil: 'Platinum Key',
    source: 'Damascus Crab in Snowfly Forest East (Nature’s Womb via City Walls East Rood Inverse door)',
    opensDoor: 'Iron Maiden B1 — Impalement South door → Knotting (Wyvern Queen, 15 INT; South exit from Knotting into Iron Maiden B2 — The Eunics’ Lot is unlocked!)',
    cycle: 'New Game+ Only',
  },
];

export const IRON_MAIDEN_B2_ROUTES: readonly IronMaidenRoutePlan[] = [
  {
    id: 'im-b2-fast',
    title: 'Fastest Path From The Strappado to B3 (3 Moves)',
    badge: 'QUICK ROUTE',
    steps: [
      'Rooms 1–10: From The Eunics’ Lot, walk straight South through Dark Dragon, Ravana, Dragon Zombie, Death & Ogre Zombie, and The Spider (optional side chests: West → Squassation for Hagane Hoplite Shield & East → Lead Sprinkler for Hagane Hoplite Helm) into The Strappado.',
      '1. The Strappado → East → Tablillas',
      '2. Tablillas → East → Tormentum Insomniae',
      '3. Tormentum Insomniae → North → Iron Maiden B3 (The Iron Maiden)',
    ],
    note: 'Do NOT rotate the camera in the B2 Paling fog — keep South facing the top of the screen! Warning: taking the South door of Tormentum Insomniae or Dragging warps you all the way back to The Rack.',
  },
  {
    id: 'im-b2-100',
    title: '100% Map Single-Pass Route Through Lower B2 (All 10 Maze Rooms)',
    badge: '100% MAP (22/22)',
    steps: [
      '1. The Strappado → West → Thumbscrews',
      '2. Thumbscrews → West → Pendulum',
      '3. Pendulum → South → Dragging (do NOT exit South — warps to The Rack!)',
      '4. Dragging → East → Strangulation',
      '5. Strangulation → North → Tablillas',
      '6. Tablillas → North → Ordeal by Water',
      '7. Ordeal by Water → West → Tongue Slicer',
      '8. Tongue Slicer → South → Brank',
      '9. Brank → West → Tormentum Insomniae',
      '10. Tormentum Insomniae → North → Iron Maiden B3 (The Iron Maiden)',
    ],
    note: 'You do NOT need 149 HP or less for 100% Map — every B2 room is reachable at full HP. This single pass covers all 7 maze rooms skipped by the quick route.',
  },
  {
    id: 'im-b3-exit',
    title: 'Iron Maiden B3 Layout, Chests & Direct Keep Warp Exit',
    badge: 'B3 (4 ROOMS)',
    steps: [
      '1. The Iron Maiden: Defeat [[SPOILER:B3 Superboss|Asura]] (999 HP Human; use Leadbones/Curse to cancel Surging Balm, then Water Avalanche Level 4 or Legs/Head chains) for Tigertail Sigil & Title #10.',
      '2. Judgement (North of The Iron Maiden): West → Saint Elmo’s Belt chest (Hagane Hoplite Leggings & Hagane Hoplite Glove); East → Dunking the Witch chest (Hagane Hoplite Armor & Hagane Hoplite Glove).',
      '3. Exit: Iron Maiden has NO Teleportation Circle — step through the North door of Judgement to warp straight back to The Keep (The Soldier’s Bedding)!',
    ],
    note: 'Marlene’s Ring drops at ~3.1% (8/255) ONLY in the Keep Time Trial (Tigertail Sigil — Wiping Blood from Blades), NOT in Iron Maiden B3. For Holy Win farming, shuttle North/South between B3 The Iron Maiden and B2 Tormentum Insomniae at 149 HP or less.',
  },
];

export const IRON_MAIDEN_LOW_HP_ROOMS: readonly IronMaidenLowHpRoom[] = [
  {
    id: 'im-hp-tormentum',
    room: 'Tormentum Insomniae',
    enemy: 'Last Crusader (400 HP, Evil)',
    weaponAndMaterial: 'Excalibur — Holy Win [Damascus]',
    gripAndGems: 'Spiral Hilt [3] + Arturos Gem (+30 all) + Berial Blackpearl',
    dropRate: '3/255 (~1.2%)',
    priority: 'top',
  },
  {
    id: 'im-hp-mind-burns',
    room: 'The Mind Burns',
    enemy: 'Dark Crusader (540 HP)',
    weaponAndMaterial: 'Pinaka — Rhomphaia [Damascus]',
    gripAndGems: 'Power Palm [3] + Galerian + Titan Malachite',
    dropRate: '10/255 (~3.9%)',
    priority: 'top',
  },
  {
    id: 'im-hp-spider',
    room: 'The Spider',
    enemy: 'Dark Crusader (540 HP)',
    weaponAndMaterial: 'Ascalon — Rhomphaia [Damascus]',
    gripAndGems: 'Murderer’s Hilt [2] + Gervin + Dao Moonstone',
    dropRate: '8/255 (~3.1%)',
    priority: 'top',
  },
  {
    id: 'im-hp-tablillas',
    room: 'Tablillas',
    enemy: 'Dark Crusader (540 HP)',
    weaponAndMaterial: 'Isolde — Rhomphaia [Hagane]',
    gripAndGems: 'Spiral Hilt [3] + Tertia + Marid Aquamarine',
    dropRate: '5/255 (~2.0%)',
    priority: 'spiral-hilt',
  },
  {
    id: 'im-hp-brank',
    room: 'Brank',
    enemy: 'Dark Crusader (540 HP)',
    weaponAndMaterial: 'Dainslaif — Rhomphaia [Silver]',
    gripAndGems: 'Spiral Hilt [3] + Lancer + Seraphim Diamond',
    dropRate: '5/255 (~2.0%)',
    priority: 'spiral-hilt',
  },
  {
    id: 'im-hp-eunics',
    room: 'The Eunics’ Lot',
    enemy: 'Dark Crusader (540 HP)',
    weaponAndMaterial: 'Brionac — Rhomphaia [Hagane]',
    gripAndGems: 'Power Palm [3] + Polaris + Sigguld',
    dropRate: '13/255 (~5.1%)',
    priority: 'standard',
  },
  {
    id: 'im-hp-oven',
    room: 'The Oven at Neisse',
    enemy: 'Dark Crusader (540 HP)',
    weaponAndMaterial: 'Mjolnir — Rhomphaia [Silver]',
    gripAndGems: 'Power Palm [3] + Basivalen + Altema',
    dropRate: '13/255 (~5.1%)',
    priority: 'standard',
  },
  {
    id: 'im-hp-rack',
    room: 'The Rack',
    enemy: 'Dark Crusader (540 HP)',
    weaponAndMaterial: 'Sarnga — Rhomphaia [Hagane]',
    gripAndGems: 'Murderer’s Hilt [2] + Vedivier + Djinn Amber',
    dropRate: '10/255 (~3.9%)',
    priority: 'standard',
  },
  {
    id: 'im-hp-cold-bridle',
    room: 'The Cold’s Bridle',
    enemy: 'Dark Crusader (540 HP)',
    weaponAndMaterial: 'Izanagi — Rhomphaia [Silver]',
    gripAndGems: 'Murderer’s Hilt [2] + Berion + Ifrit Carnelian',
    dropRate: '8/255 (~3.1%)',
    priority: 'standard',
  },
];

// ============================================================================
// PART 6: LAZY SEARCH DOCUMENTS (16 TARGETED QUERIES, SPOILER-SAFE)
// ============================================================================

export const DEEP_FORGE_SEARCH_DOC_COUNT = 16;

export function buildForgeCombinationSearchDocs(): ForgeDeepSearchDoc[] {
  return [
    {
      id: 'deep-forge-simulator',
      title: 'Interactive Damascus & Hagane Material Combination Simulator',
      subtitle: 'Test exact Blade, Shield (6×6), and Armor (Slot 1 + Slot 2) combinations & required Workshop',
      category: 'FORGE PLANNER',
      tab: 'workshops-gear',
      stopId: 'forge-material-sim',
      keywords: 'material combination simulator blade shield armor damascus hagane silver bronze iron wood leather godhands',
    },
    {
      id: 'deep-forge-blade-flukes',
      title: '8 Cross-Type Blade → Damascus Recipes & 9-Tier Blade Dominance',
      subtitle: 'Strict Slot 1 + Slot 2 order: Heavy Mace > Polearm > Great Axe > Great Sword > Crossbow > Axe/Mace > Sword > Staff > Dagger',
      category: 'FORGE PLANNER',
      tab: 'workshops-gear',
      stopId: 'forge-material-sim',
      keywords: '8 blade recipes damascus dominance ranking heavy mace polearm great axe great sword crossbow slot order',
    },
    {
      id: 'deep-forge-shield-matrix',
      title: 'Complete 6×6 Shield Material Chart & Bronze + Hagane → Silver Recipe',
      subtitle: 'Bronze (Slot 1) + Hagane (Slot 2) = Silver; ONLY Wood + Damascus or Damascus + Damascus stays Damascus',
      category: 'FORGE PLANNER',
      tab: 'workshops-gear',
      stopId: 'forge-shield-armor-tables',
      keywords: 'shield material chart matrix 6x6 bronze hagane silver wood damascus dread shield circle shield',
    },
    {
      id: 'deep-forge-armor-flukes',
      title: 'Armor Slot Dominance (Leg > Arm > Body > Helm), Morphs & 4 Damascus Recipes',
      subtitle: 'Leather Helm + Hagane Arm → Silver (either order); Hagane Leg (Slot 1) + Silver Leg (Slot 2) → Damascus Leggings',
      category: 'FORGE PLANNER',
      tab: 'workshops-gear',
      stopId: 'forge-shield-armor-tables',
      keywords: 'armor combination morph table silver helm leather leg leather body hagane leg silver leg damascus armor',
    },
    {
      id: 'deep-forge-blade-ladders',
      title: 'All 10 Weapon Classes: Ultimate Blade Ladders & Drop-Only Caps',
      subtitle: 'Jamadhar, Rhomphaia, Holy Win (43 STR), Crescent, War Maul, Halberd, Sage’s Cane, Destroyer, Brandestoc, Arbalest',
      category: 'FORGE PLANNER',
      tab: 'workshops-gear',
      stopId: 'forge-blade-ladders',
      keywords: 'ultimate weapons jamadhar wakizashi rhomphaia rune blade holy win excalibur crescent war maul halberd sages cane destroyer brandestoc arbalest',
    },
    {
      id: 'deep-forge-holy-win-converter',
      title: 'Holy Win (43 STR) & Rhomphaia Special Damascus Blade Converters',
      subtitle: 'Damascus Holy Win in Slot 1 converts Crossbow, Axe/Mace, Sword, Staff & Dagger in Slot 2 to Damascus',
      category: 'FORGE PLANNER',
      tab: 'workshops-gear',
      stopId: 'forge-blade-ladders',
      keywords: 'holy win 43 str converter rhomphaia hand of light impossible damascus spiral hilt excalibur',
    },
    {
      id: 'deep-forge-dread-shield',
      title: 'Shortest Damascus Dread Shield Path (16-Tier Ladder via Godhands)',
      subtitle: 'Start from Damascus Circle Shield (Gallows Chest #2) + Wood Shields up to Hoplite → Jazeraint → Dread',
      category: 'FORGE PLANNER',
      tab: 'workshops-gear',
      stopId: 'forge-defense-routes',
      keywords: 'dread shield jazeraint hoplite oval knight heater kite round spiked tower circle pelta targe',
    },
    {
      id: 'deep-forge-dread-armor',
      title: 'Shortest Damascus Dread Armor Path (Helm, Body, Legs & Arms)',
      subtitle: 'Hagane Plate Leggings + Silver Fluted Leggings → Damascus Hoplite Leggings → Jazeraint → Dread',
      category: 'FORGE PLANNER',
      tab: 'workshops-gear',
      stopId: 'forge-defense-routes',
      keywords: 'dread armor fluted missaglia tilt glove freiturnier rondanche brigandine burgonet bite the masters wounds',
    },
    {
      id: 'deep-forge-hoplite-int',
      title: 'Leather Hoplite Armor + Wood Hoplite Shield (+29 INT Magic Defense Set)',
      subtitle: '6-piece Leather Hoplite (incl. 2 Gloves) + Wood Hoplite Shield = 139 INT vs. 110 INT Damascus Dread',
      category: 'FORGE PLANNER',
      tab: 'workshops-gear',
      stopId: 'forge-defense-routes',
      keywords: 'hoplite armor leather wood hoplite shield 29 int 25 int magic defense squassation lead sprinkler',
    },
    {
      id: 'deep-forge-class-retention',
      title: 'Class & Affinity 100-Max Combination Rule & Three-Blade Method',
      subtitle: 'Maxed 100 stats stay 100 when combining; DP & PP average; single unchained hits on Training Dummies',
      category: 'FORGE PLANNER',
      tab: 'workshops-gear',
      stopId: 'forge-defense-routes',
      keywords: 'class affinity inheritance 100 retention three blade method combine stats negative dp pp',
    },
    {
      id: 'deep-forge-dummies',
      title: 'All 7 Training Dummies (100 Stat Cap & 5-Limb Affinity Dummy)',
      subtitle: 'Wine Cellar Worker’s Breakroom trains Dark, Air, Earth, Water & Fire by limb; Gharmes Walk trains Light',
      category: 'FORGE PLANNER',
      tab: 'workshops-gear',
      stopId: 'forge-dummies-combat',
      keywords: 'training dummy 100 cap workers breakroom blackmarket gharmes walk from boy to hero dark tunnel boys training room',
    },
    {
      id: 'deep-forge-dp-manabreaker',
      title: 'DP/PP 50% Power Swing, Spell Stacking Slots & Manabreaker Gem Bug',
      subtitle: '1 Stat spell + 1 Equipment spell max; Magic Ward blocks own Heal; Manabreaker makes own Heal miss!',
      category: 'FORGE PLANNER',
      tab: 'workshops-gear',
      stopId: 'forge-dummies-combat',
      keywords: 'dp durability pp phantom points spell stacking prostasia fusion magic ward manabreaker bug vera tonic',
    },
    {
      id: 'deep-forge-im-keys',
      title: 'Iron Maiden B1–B3 Complete Key Chain & Impalement Soft-Lock Warning',
      subtitle: 'The Cage (unlocked) → Tearose Sigil (Cauldron) → Steel Key (Hanging) → Platinum Key (Impalement; bring BOTH before dropping!)',
      category: 'IRON MAIDEN',
      tab: 'workshops-gear',
      stopId: 'forge-iron-maiden',
      keywords: 'iron maiden b1 keys tearose sigil iron key steel key platinum key gold key impalement softlock knotting',
    },
    {
      id: 'deep-forge-im-b2-routes',
      title: 'Iron Maiden B2 Fog-Maze Routes: 3-Move Fast Path & 10-Move 100% Map Path',
      subtitle: 'Fast: E → E → N from The Strappado; 100% Map: W → W → S → E → N → N → W → S → W → N (avoid South warp traps!)',
      category: 'IRON MAIDEN',
      tab: 'workshops-gear',
      stopId: 'forge-iron-maiden',
      keywords: 'iron maiden b2 route fog maze paling strappado thumbscrews pendulum dragging strangulation tablillas ordeal by water tongue slicer brank tormentum insomniae',
    },
    {
      id: 'deep-forge-im-low-hp',
      title: 'All 9 Iron Maiden B2 Low-HP (149 HP or Less) Crusader Drop Rooms',
      subtitle: 'Damascus Excalibur Holy Win at ~1.2% (3/255), Pinaka & Ascalon Rhomphaias, Isolde & Dainslaif 3-gem Spiral Hilts + safe HP-lowering tips',
      category: 'IRON MAIDEN',
      tab: 'workshops-gear',
      stopId: 'forge-iron-maiden',
      keywords: '149 hp 150 hp low hp last crusader dark crusader pinaka ascalon isolde dainslaif brionac mjolnir sarnga izanagi crimson pain',
    },
    {
      id: 'deep-forge-im-b3',
      title: 'Iron Maiden B3 Layout, Hagane Hoplite Chests & Direct Keep Warp Exit',
      subtitle: '[[SPOILER:B3 Superboss|Asura]] (999 HP) → Judgement North door warps directly back to The Keep (no Teleport Circle)',
      category: 'IRON MAIDEN',
      tab: 'workshops-gear',
      stopId: 'forge-iron-maiden',
      keywords: 'iron maiden b3 judgement saint elmos belt dunking the witch tigertail sigil marlenes ring keep warp exit',
    },
  ];
}
