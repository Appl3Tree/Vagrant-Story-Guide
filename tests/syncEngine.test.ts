import { describe, expect, it } from 'vitest';
import { createEmptyState } from '../src/lib/storage';
import { diffGuideStates, mergeGuideStates, statesEquivalent } from '../src/lib/syncEngine';

describe('syncEngine conflict & merge', () => {
  it('detects conflicts and merges disjoint checkmarks & notes safely', () => {
    const local = createEmptyState();
    local.checked['ws-06-godhands'] = true;
    local.notes = 'Local note';
    local.updatedAt = 2000;

    const cloud = createEmptyState();
    cloud.checked['ug-01-holy-win'] = true;
    cloud.notes = 'Cloud note';
    cloud.updatedAt = 1000;

    const diff = diffGuideStates(local, cloud);
    expect(diff.hasConflict).toBe(true);
    const merged = mergeGuideStates(local, cloud);
    expect(merged.checked['ws-06-godhands']).toBe(true);
    expect(merged.checked['ug-01-holy-win']).toBe(true);
    expect(statesEquivalent(local, merged)).toBe(false);
  });
});
