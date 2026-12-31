import { describe, expect, it } from 'vitest';
import { computeProgress, computeRiskGates } from '../src/lib/progressAndGate';
import { ALL_TRACKABLES } from '../src/data/trackables';

describe('progressAndGate invariants', () => {
  it('tracks all 72 canonical milestones and evaluates NG+ / GMB gates accurately', () => {
    expect(ALL_TRACKABLES.length).toBe(72);
    expect(computeProgress({}).total).toBe(72);
    const gates = computeRiskGates({
      'wt-10-great-cathedral': true,
      'wt-11-ngplus-godhands': true,
      'tit-03-treasure': true,
      'tit-04-wanderer': true,
    });
    expect(gates.find((g) => g.id === 'gate-cycle1')?.cleared).toBe(true);
    expect(gates.find((g) => g.id === 'gate-godhands')?.cleared).toBe(true);
    expect(gates.find((g) => g.id === 'gate-map-chests')?.cleared).toBe(true);
    expect(gates.find((g) => g.id === 'gate-gmb')?.cleared).toBe(false);
  });
});
