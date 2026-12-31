import type { GuideStateV2 } from '../types/guide';
import { sanitizeState } from './storage';

export interface DiffResult {
  onlyLocalIds: string[];
  onlyCloudIds: string[];
  hasConflict: boolean;
}

function isChecked(map: Record<string, boolean>, id: string): boolean {
  return Object.prototype.hasOwnProperty.call(map, id) && map[id] === true;
}

export function diffGuideStates(local: GuideStateV2, cloud: GuideStateV2): DiffResult {
  const onlyLocalIds = Object.keys(local.checked)
    .filter((id) => isChecked(local.checked, id) && !isChecked(cloud.checked, id))
    .sort();
  const onlyCloudIds = Object.keys(cloud.checked)
    .filter((id) => isChecked(cloud.checked, id) && !isChecked(local.checked, id))
    .sort();
  const notesConflict =
    local.notes.trim().length > 0 &&
    cloud.notes.trim().length > 0 &&
    local.notes.trim() !== cloud.notes.trim();

  return {
    onlyLocalIds,
    onlyCloudIds,
    hasConflict: (onlyLocalIds.length > 0 && onlyCloudIds.length > 0) || notesConflict,
  };
}

export function mergeGuideStates(local: GuideStateV2, cloud: GuideStateV2): GuideStateV2 {
  const checked: Record<string, boolean> = { ...cloud.checked, ...local.checked };
  const localTrim = local.notes.trim();
  const cloudTrim = cloud.notes.trim();
  let notes = local.notes;
  if (!localTrim && cloudTrim) notes = cloud.notes;
  else if (localTrim && cloudTrim && localTrim !== cloudTrim) {
    notes = `${localTrim}\n\n--- Merged Cloud Notes ---\n${cloudTrim}`;
  }
  const newer = local.updatedAt >= cloud.updatedAt ? local : cloud;
  return sanitizeState({
    schemaVersion: 2,
    checked,
    preferences: newer.preferences,
    notes,
    lastVisitedStopId: newer.lastVisitedStopId ?? local.lastVisitedStopId ?? cloud.lastVisitedStopId,
    updatedAt: Math.max(local.updatedAt, cloud.updatedAt, Date.now()),
  });
}

export function statesEquivalent(a: GuideStateV2, b: GuideStateV2): boolean {
  const aKeys = Object.keys(a.checked).filter((k) => isChecked(a.checked, k));
  const bKeys = Object.keys(b.checked).filter((k) => isChecked(b.checked, k));
  if (aKeys.length !== bKeys.length) return false;
  for (const key of aKeys) {
    if (!isChecked(b.checked, key)) return false;
  }
  return (
    a.notes === b.notes &&
    a.lastVisitedStopId === b.lastVisitedStopId &&
    a.preferences.theme === b.preferences.theme &&
    a.preferences.regionMode === b.preferences.regionMode &&
    a.preferences.guideMode === b.preferences.guideMode &&
    a.preferences.spoilerSafe === b.preferences.spoilerSafe
  );
}
