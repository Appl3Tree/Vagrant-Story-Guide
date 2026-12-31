import { ALL_TRACKABLES } from '../data/trackables';
import { RISK_GATES } from '../data/guideMeta';

export interface ProgressBreakdown {
  total: number;
  done: number;
  percent: number;
  byCategory: Record<'walkthrough' | 'map' | 'workshop' | 'gear' | 'combat' | 'title', { done: number; total: number }>;
}

export function computeProgress(checked: Record<string, boolean>): ProgressBreakdown {
  const byCategory: ProgressBreakdown['byCategory'] = {
    walkthrough: { done: 0, total: 0 },
    map: { done: 0, total: 0 },
    workshop: { done: 0, total: 0 },
    gear: { done: 0, total: 0 },
    combat: { done: 0, total: 0 },
    title: { done: 0, total: 0 },
  };
  let done = 0;
  for (const item of ALL_TRACKABLES) {
    byCategory[item.category].total += 1;
    if (Object.prototype.hasOwnProperty.call(checked, item.id) && checked[item.id]) {
      byCategory[item.category].done += 1;
      done += 1;
    }
  }
  const total = ALL_TRACKABLES.length;
  return {
    total,
    done,
    percent: total === 0 ? 0 : Math.round((done / total) * 100),
    byCategory,
  };
}

export interface GateStatus {
  id: string;
  label: string;
  cleared: boolean;
}

export function computeRiskGates(checked: Record<string, boolean>): GateStatus[] {
  return RISK_GATES.map((gate) => ({
    id: gate.id,
    label: gate.label,
    cleared: gate.requiredIds.every(
      (req) => Object.prototype.hasOwnProperty.call(checked, req) && checked[req],
    ),
  }));
}
