import { useEffect, useRef, useState } from 'react';
import { parseSpoilerTokens } from '../../lib/spoilerText';

interface SpoilerTextProps {
  text: string;
  spoilerSafe: boolean;
  className?: string;
}

export function SpoilerText({ text, spoilerSafe, className }: SpoilerTextProps) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const revealedRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pendingFocus, setPendingFocus] = useState<{ key: string; target: 'revealed' | 'trigger' } | null>(null);

  useEffect(() => {
    if (spoilerSafe) setRevealed({});
  }, [spoilerSafe]);

  useEffect(() => {
    if (!pendingFocus) return;
    const el =
      pendingFocus.target === 'revealed'
        ? revealedRefs.current[pendingFocus.key]
        : triggerRefs.current[pendingFocus.key];
    if (el) el.focus({ preventScroll: true });
    setPendingFocus(null);
  }, [pendingFocus, revealed]);

  const segments = parseSpoilerTokens(text);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'text') return <span key={idx}>{seg.value}</span>;
        const tokenKey = seg.tokenKey ?? `${idx}`;
        const isShown = !spoilerSafe || Boolean(revealed[tokenKey]);
        if (isShown) {
          return (
            <span
              key={tokenKey}
              ref={(el) => {
                revealedRefs.current[tokenKey] = el;
              }}
              tabIndex={-1}
              className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-medium text-[var(--ink-primary)] bg-[var(--accent-brass-soft)] border border-[var(--accent-brass-border)]"
            >
              <span>{seg.secret}</span>
              {spoilerSafe && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setRevealed((prev) => ({ ...prev, [tokenKey]: false }));
                    setPendingFocus({ key: tokenKey, target: 'trigger' });
                  }}
                  className="inline-flex items-center min-h-6 px-1.5 font-mono text-[10px] underline text-[var(--accent-brass)]"
                  aria-label={`Hide spoiler for ${seg.alias}`}
                >
                  [hide]
                </button>
              )}
            </span>
          );
        }
        return (
          <button
            key={tokenKey}
            ref={(el) => {
              triggerRefs.current[tokenKey] = el;
            }}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setRevealed((prev) => ({ ...prev, [tokenKey]: true }));
              setPendingFocus({ key: tokenKey, target: 'revealed' });
            }}
            className="inline-flex items-center gap-1 min-h-6 leading-none rounded px-1.5 py-0.5 text-xs font-semibold align-baseline vs-badge-brass hover:border-[var(--accent-brass)] transition-all"
            title="Spoiler-Safe redaction — click to reveal"
            aria-label={`Reveal spoiler for ${seg.alias}`}
          >
            <span>{seg.alias}</span>
            <span className="font-mono text-[10px] font-bold">[reveal]</span>
          </button>
        );
      })}
    </span>
  );
}
