export function CombatRiskAndChainSchematic() {
  return (
    <div className="rounded-2xl vs-card p-4 space-y-2">
      <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--accent-crimson)]">
        RISK Escalation, Phantom Points & 40 Break Arts Overview
      </p>
      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 880 236"
          className="w-full min-w-[660px] h-auto"
          role="img"
          aria-label="Vagrant Story RISK Chain Escalation, Phantom Points, and 40 Break Arts Rules"
        >
          <g aria-hidden="true">
            <text x="20" y="28" className="svg-title" fontSize="13">
              RISK ESCALATION (0–100) · PHANTOM POINTS (PP) · 28 BATTLE ABILITIES & 40 BREAK ARTS
            </text>

            <rect x="20" y="44" width="840" height="82" rx="12" className="svg-node-bg" strokeWidth="1.5" />
            <rect x="28" y="52" width="824" height="5" rx="2.5" fill="var(--accent-crimson)" />
            <text x="36" y="75" fontSize="12" fontWeight="700" className="svg-label">
              Chain RISK Spike: Hits 1–8 (+1 each = 8) → Hit 9 (+11 = 19) → Hit 10 (+13 = 32) → Hit 12 (64) → Hit 14 (100 CAP!)
            </text>
            <text x="36" y="96" fontSize="11" className="svg-sub">
              • At 100 RISK: Defense is cut by 1/3 and Acc drops — BUT Crits, Heal potency & Unlock/Analyze hit% surge!
            </text>
            <text x="36" y="114" fontSize="11" className="svg-sub">
              • Lower RISK: Vera Root (−25), Bulb (−50), Tonic (−75), Potion (−100), Staff Break Art Riskbreak, or stand still out of combat.
            </text>

            {[
              { x: 20, color: 'var(--accent-brass)', tag: 'PHANTOM POINTS', line1: 'Full PP = +25% STR', line2: 'Crossbow PP% is HALVED!' },
              { x: 234, color: 'var(--accent-steel)', tag: '40 BREAK ARTS', line1: '10 Sets × 4 (0 RISK)', line2: 'Axe/Mace share · Bare Hands = #10' },
              { x: 448, color: 'var(--accent-crimson)', tag: '28 ABILITIES', line1: '14 Chain + 14 Defense', line2: 'Phantom Pain/Shield learn LAST' },
              { x: 662, color: 'var(--accent-verdigris)', tag: '50+1 SPELLS', line1: '4 Grimoire Schools', line2: 'Teleport = Auto (Undercity E Lich)' },
            ].map((f) => (
              <g key={f.tag}>
                <rect x={f.x} y="140" width="198" height="82" rx="10" className="svg-node-bg" strokeWidth="1.25" />
                <rect x={f.x + 8} y="148" width="182" height="4" rx="2" fill={f.color} />
                <text x={f.x + 12} y="169" fontSize="10.5" fontWeight="700" fill={f.color} className="font-mono">
                  {f.tag}
                </text>
                <text x={f.x + 12} y="189" fontSize="12" fontWeight="700" className="svg-label">
                  {f.line1}
                </text>
                <text x={f.x + 12} y="208" fontSize="10.5" className="svg-sub">
                  {f.line2}
                </text>
              </g>
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
