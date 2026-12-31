import { describe, expect, it } from 'vitest';
import { formatSpoilerText, parseSpoilerTokens } from '../src/lib/spoilerText';

describe('spoilerText parser', () => {
  it('redacts Guildenstern, Dark Angel, and Asura when spoilerSafe is true', () => {
    const sample = 'Face [[SPOILER:Final Boss|Romeo Guildenstern → Dark Angel]] and [[SPOILER:B3 Superboss|Asura]].';
    expect(formatSpoilerText(sample, true)).toBe('Face Final Boss and B3 Superboss.');
    expect(formatSpoilerText(sample, false)).toBe('Face Romeo Guildenstern → Dark Angel and Asura.');
    expect(parseSpoilerTokens(sample).filter((s) => s.type === 'spoiler').length).toBe(2);
  });
});
