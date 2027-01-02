import { formatSpoilerText } from '../../lib/spoilerText';

interface LeaMondeLoopSchematicProps {
  spoilerSafe: boolean;
  checked: Record<string, boolean>;
  onSelectStop: (stopId: string) => void;
}

export function LeaMondeLoopSchematic({
  spoilerSafe,
  checked,
  onSelectStop,
}: LeaMondeLoopSchematicProps) {
  const nodes = [
    {
      id: 'wt-01-prologue-wine-cellar',
      x: 20,
      y: 66,
      w: 196,
      h: 112,
      accent: 'var(--accent-crimson)',
      tag: 'CYCLE 1 · ACTS I–III',
      title: 'Cellar → Cathedral Roof',
      sub1: '5 Workshops · Teleport (Lich)',
      sub2: 'Drink ALL Misc. at L4 Atrium!',
    },
    {
      id: 'wt-11-ngplus-godhands',
      x: 236,
      y: 66,
      w: 196,
      h: 112,
      accent: 'var(--accent-brass)',
      tag: 'NG+ ROOD INVERSE',
      title: 'Godhands · Gold/Plat Keys',
      sub1: '4 Rood Doors · Escapeway (8)',
      sub2: 'Snowfly East · Forgotten Path',
    },
    {
      id: 'wt-13-iron-maiden-b1-b2-map',
      x: 452,
      y: 66,
      w: 196,
      h: 112,
      accent: 'var(--accent-steel)',
      tag: 'IRON MAIDEN B2–B3',
      title: '22-Room Maze & 149 HP or Less',
      sub1: 'Holy Win ~1.2% (3/255) & Arturos',
      sub2: formatSpoilerText('B3 [[SPOILER:999-HP Boss|Asura (999 HP)]] (Tigertail)', spoilerSafe),
    },
    {
      id: 'wt-16-time-trials-gmb',
      x: 668,
      y: 66,
      w: 192,
      h: 112,
      accent: 'var(--accent-verdigris)',
      tag: '100% · 361 & 52',
      title: '8 Keep Trials & 100% Map',
      sub1: 'Atrium = 99% (359/361)',
      sub2: '100M Score + Titles #01–#16',
    },
  ];

  return (
    <div className="rounded-2xl vs-card p-4 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--accent-brass)]">
          Leá Monde First Playthrough → New Game+ Roadmap · Click any stage to jump
        </p>
        <span className="text-[11px] text-[var(--ink-muted)]">
          North American PS1 Edition: 361 Rooms · 52 Chests · 32 Titles
        </span>
      </div>
      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 880 236"
          className="w-full min-w-[660px] h-auto"
          role="group"
          aria-label="Vagrant Story Cycle 1 to NG+ Rood Inverse, Iron Maiden B2-B3, and Grand Master Breaker Progression Schematic"
        >
          <text x="20" y="30" className="svg-title" fontSize="13" aria-hidden="true">
            VAGRANT STORY — 100% LEÁ MONDE LOOP (FIRST RUN → ROOD INVERSE → IRON MAIDEN B3 → RANK 16)
          </text>
          <text x="20" y="49" className="svg-sub" fontSize="11" aria-hidden="true">
            Every chest, room, and Title can be finished in New Game+ — WARNING: Misc. Items (Elixirs, Wines, Grimoires) wipe on NG+!
          </text>

          {[216, 432, 648].map((ax) => (
            <g key={ax} aria-hidden="true">
              <line x1={ax} y1="122" x2={ax + 16} y2="122" stroke="var(--border-strong)" strokeWidth="2" />
              <polygon points={`${ax + 20},122 ${ax + 12},117 ${ax + 12},127`} fill="var(--accent-brass)" />
            </g>
          ))}

          {nodes.map((n) => {
            const done = Object.prototype.hasOwnProperty.call(checked, n.id) && checked[n.id];
            return (
              <g
                key={n.id}
                role="button"
                tabIndex={0}
                aria-label={`${n.tag}: ${n.title} — ${n.sub1}. ${n.sub2}${done ? ' (Completed)' : ''}`}
                className="cursor-pointer svg-interactive-node"
                onClick={() => onSelectStop(n.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectStop(n.id);
                  }
                }}
              >
                <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="12" className="svg-node-bg" strokeWidth="1.5" />
                <rect x={n.x + 8} y={n.y + 8} width={n.w - 16} height="5" rx="2.5" fill={n.accent} />
                <text x={n.x + 12} y={n.y + 32} fontSize="10.5" fontWeight="700" fill={n.accent} className="font-mono">
                  {n.tag} {done ? '✓' : ''}
                </text>
                <text x={n.x + 12} y={n.y + 54} fontSize="13" fontWeight="700" className="svg-label">
                  {n.title}
                </text>
                <text x={n.x + 12} y={n.y + 76} fontSize="11" className="svg-sub">
                  {n.sub1}
                </text>
                <text x={n.x + 12} y={n.y + 96} fontSize="10.5" className="svg-sub">
                  {n.sub2}
                </text>
              </g>
            );
          })}

          <rect x="20" y="194" width="840" height="30" rx="8" className="svg-node-bg" strokeWidth="1" aria-hidden="true" />
          <text x="34" y="213" fontSize="11" className="svg-sub" aria-hidden="true">
            Iron Maiden B2 100% Loop from The Strappado: W → W → S → E → N → N → W → S → W (avoids skipping 7 maze rooms!)
          </text>
        </svg>
      </div>
    </div>
  );
}
