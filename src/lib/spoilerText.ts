export const SPOILER_TOKEN_REGEX = /\[\[SPOILER:([^|\]]+)\|([^\]]+)\]\]/g;

export interface TextSegment {
  type: 'text' | 'spoiler';
  value: string;
  alias?: string;
  secret?: string;
  tokenKey?: string;
}

export function parseSpoilerTokens(input: string): TextSegment[] {
  const segments: TextSegment[] = [];
  let lastIndex = 0;
  let occurrence = 0;
  SPOILER_TOKEN_REGEX.lastIndex = 0;
  let match = SPOILER_TOKEN_REGEX.exec(input);
  while (match !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: 'text', value: input.slice(lastIndex, match.index) });
    }
    const alias = match[1].trim();
    const secret = match[2].trim();
    segments.push({
      type: 'spoiler',
      value: alias,
      alias,
      secret,
      tokenKey: `${occurrence}:${alias}:${secret}`,
    });
    occurrence += 1;
    lastIndex = match.index + match[0].length;
    match = SPOILER_TOKEN_REGEX.exec(input);
  }
  if (lastIndex < input.length) {
    segments.push({ type: 'text', value: input.slice(lastIndex) });
  }
  return segments;
}

export function formatSpoilerText(input: string, spoilerSafe: boolean): string {
  return input.replace(SPOILER_TOKEN_REGEX, (_full, alias: string, secret: string) =>
    spoilerSafe ? alias.trim() : secret.trim(),
  );
}
