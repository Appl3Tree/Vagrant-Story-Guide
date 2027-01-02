import { useEffect, useMemo, useState } from 'react';
import {
  ARMOR_DOMINANCE_ORDER,
  ARMOR_MATERIALS,
  ARMOR_UPGRADE_RECIPES,
  BLADE_DAMASCUS_FLUKES,
  BLADE_DOMINANCE_ORDER,
  BLADE_MATERIALS,
  COMBAT_DEEP_RULES,
  IRON_MAIDEN_B2_ROUTES,
  IRON_MAIDEN_KEY_CHAIN,
  IRON_MAIDEN_LOW_HP_ROOMS,
  SHIELD_MATERIAL_MATRIX,
  SHIELD_MATERIALS,
  simulateArmorMaterialCombine,
  simulateBladeMaterialCombine,
  simulateShieldMaterialCombine,
  TRAINING_DUMMIES_DATA,
  ULTIMATE_BLADE_LADDERS,
  ULTIMATE_DEFENSE_ROUTES,
  type ArmorMaterial,
  type ArmorSlotKey,
  type BladeClassRankKey,
  type BladeMaterial,
  type ShieldMaterial,
} from '../../data/forgeCombinationDeep';
import { SpoilerText } from '../ui/SpoilerText';

export interface ForgeCombinationDeepPanelProps {
  spoilerSafe: boolean;
  focusTarget?: { id: string; seq: number };
  layoutReady?: boolean;
}

type SimMode = 'blade' | 'shield' | 'armor';

const QUICK_ANCHORS = [
  { id: 'forge-material-sim', label: 'Material Simulator' },
  { id: 'forge-shield-armor-tables', label: '6×6 Shield & Armor Tables' },
  { id: 'forge-blade-ladders', label: '10 Ultimate Blade Ladders' },
  { id: 'forge-defense-routes', label: 'Dread & Hoplite Routes' },
  { id: 'forge-dummies-combat', label: '7 Dummies & Combat Math' },
  { id: 'forge-iron-maiden', label: 'Iron Maiden B1–B3 Navigator' },
] as const;

const OWN_ANCHORS = new Set<string>(QUICK_ANCHORS.map((a) => a.id));

function outcomeBadgeClass(outcome: 'upgrade' | 'preserved' | 'downgrade'): string {
  if (outcome === 'upgrade') return 'vs-badge-verdigris';
  if (outcome === 'downgrade') return 'vs-badge-crimson';
  return 'vs-badge-steel';
}

function outcomeLabel(outcome: 'upgrade' | 'preserved' | 'downgrade'): string {
  if (outcome === 'upgrade') return 'UPGRADE';
  if (outcome === 'downgrade') return 'DOWNGRADE TRAP';
  return 'PRESERVED';
}

function materialCellClass(mat: ShieldMaterial): string {
  if (mat === 'Damascus') return 'vs-badge-crimson font-bold';
  if (mat === 'Silver') return 'vs-badge-steel font-bold';
  if (mat === 'Hagane') return 'vs-badge-verdigris font-semibold';
  return 'text-[var(--ink-secondary)]';
}

export function ForgeCombinationDeepPanel({
  spoilerSafe,
  focusTarget,
  layoutReady = true,
}: ForgeCombinationDeepPanelProps) {
  const [simMode, setSimMode] = useState<SimMode>('blade');

  // Blade simulator state
  const [blade1Class, setBlade1Class] = useState<BladeClassRankKey>('Axe / Mace');
  const [blade1Mat, setBlade1Mat] = useState<BladeMaterial>('Hagane');
  const [blade2Class, setBlade2Class] = useState<BladeClassRankKey>('Polearm');
  const [blade2Mat, setBlade2Mat] = useState<BladeMaterial>('Silver');

  // Shield simulator state
  const [shield1Mat, setShield1Mat] = useState<ShieldMaterial>('Bronze');
  const [shield2Mat, setShield2Mat] = useState<ShieldMaterial>('Hagane');

  // Armor simulator state
  const [armor1Slot, setArmor1Slot] = useState<ArmorSlotKey>('Leg');
  const [armor1Mat, setArmor1Mat] = useState<ArmorMaterial>('Hagane');
  const [armor2Slot, setArmor2Slot] = useState<ArmorSlotKey>('Leg');
  const [armor2Mat, setArmor2Mat] = useState<ArmorMaterial>('Silver');

  // Weapon ladder search filter
  const [ladderQuery, setLadderQuery] = useState('');

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    el.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!layoutReady || !focusTarget || !OWN_ANCHORS.has(focusTarget.id)) return;
    scrollToSection(focusTarget.id);
  }, [focusTarget, layoutReady]);

  const bladeResult = useMemo(
    () => simulateBladeMaterialCombine(blade1Class, blade1Mat, blade2Class, blade2Mat),
    [blade1Class, blade1Mat, blade2Class, blade2Mat],
  );

  const shieldResult = useMemo(
    () => simulateShieldMaterialCombine(shield1Mat, shield2Mat),
    [shield1Mat, shield2Mat],
  );

  const armorResult = useMemo(
    () => simulateArmorMaterialCombine(armor1Slot, armor1Mat, armor2Slot, armor2Mat),
    [armor1Slot, armor1Mat, armor2Slot, armor2Mat],
  );

  const activeResult =
    simMode === 'blade' ? bladeResult : simMode === 'shield' ? shieldResult : armorResult;

  const filteredLadders = useMemo(() => {
    const q = ladderQuery.trim().toLowerCase();
    if (!q) return ULTIMATE_BLADE_LADDERS;
    return ULTIMATE_BLADE_LADDERS.filter((b) =>
      `${b.weaponClass} ${b.ultimateBlade} ${b.forgeCapBlade ?? ''} ${b.finalChain} ${b.acquisitionNote}`
        .toLowerCase()
        .includes(q),
    );
  }, [ladderQuery]);

  return (
    <div className="space-y-6">
      {/* Quick-jump navigation bar */}
      <nav
        aria-label="Workshop combination charts and Iron Maiden reference"
        className="rounded-2xl vs-card p-3.5 flex flex-wrap items-center gap-2 text-xs"
      >
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-brass)]">
          Deep Forge &amp; Iron Maiden Charts:
        </span>
        {QUICK_ANCHORS.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => scrollToSection(a.id)}
            className="btn-secondary min-h-9 rounded-lg px-2.5 py-1.5 text-xs font-semibold"
          >
            {a.label}
          </button>
        ))}
      </nav>

      {/* =====================================================================
          1. INTERACTIVE MATERIAL COMBINATION SIMULATOR
         ===================================================================== */}
      <section
        id="forge-material-sim"
        tabIndex={-1}
        className="rounded-2xl vs-card p-5 space-y-4 scroll-mt-56 sm:scroll-mt-32 outline-none"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-brass)]">
              WORKSHOP COMBINATION RULES · SLOT ORDER MATTERS
            </p>
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Interactive Damascus &amp; Hagane Material Simulator
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              Test any Slot 1 + Slot 2 pairing before risking rare Silver or Damascus gear at a Workshop.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Equipment type">
            {(
              [
                { id: 'blade', label: 'Blade + Blade' },
                { id: 'shield', label: 'Shield + Shield' },
                { id: 'armor', label: 'Armor + Armor' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                aria-pressed={simMode === m.id}
                onClick={() => setSimMode(m.id)}
                className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  simMode === m.id ? 'tab-pill-active' : 'btn-secondary'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* Famous Presets */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono text-[11px] font-bold uppercase text-[var(--ink-muted)]">
            Try Key Recipes:
          </span>
          <button
            type="button"
            onClick={() => {
              setSimMode('blade');
              setBlade1Class('Axe / Mace');
              setBlade1Mat('Hagane');
              setBlade2Class('Polearm');
              setBlade2Mat('Silver');
            }}
            className="btn-secondary min-h-9 rounded-lg px-2.5 py-1.5 text-xs"
          >
            Hagane Axe + Silver Polearm → Damascus
          </button>
          <button
            type="button"
            onClick={() => {
              setSimMode('shield');
              setShield1Mat('Bronze');
              setShield2Mat('Hagane');
            }}
            className="btn-secondary min-h-9 rounded-lg px-2.5 py-1.5 text-xs"
          >
            Bronze + Hagane Shield → Silver
          </button>
          <button
            type="button"
            onClick={() => {
              setSimMode('shield');
              setShield1Mat('Wood');
              setShield2Mat('Damascus');
            }}
            className="btn-secondary min-h-9 rounded-lg px-2.5 py-1.5 text-xs"
          >
            Wood + Damascus Shield → Damascus
          </button>
          <button
            type="button"
            onClick={() => {
              setSimMode('armor');
              setArmor1Slot('Leg');
              setArmor1Mat('Hagane');
              setArmor2Slot('Leg');
              setArmor2Mat('Silver');
            }}
            className="btn-secondary min-h-9 rounded-lg px-2.5 py-1.5 text-xs"
          >
            Hagane Leg + Silver Leg → Damascus
          </button>
          <button
            type="button"
            onClick={() => {
              setSimMode('blade');
              setBlade1Class('Sword');
              setBlade1Mat('Silver');
              setBlade2Class('Sword');
              setBlade2Mat('Damascus');
            }}
            className="btn-secondary min-h-9 rounded-lg px-2.5 py-1.5 text-xs"
          >
            Silver + Damascus Sword Trap
          </button>
        </div>

        {/* Inputs + Live Result */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3 text-xs">
          {/* Slot 1 */}
          <div className="rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-2 min-w-0">
            <p className="font-mono text-[11px] font-bold uppercase text-[var(--accent-brass)]">
              Slot 1 (First Item Selected)
            </p>
            {simMode === 'blade' && (
              <>
                <label htmlFor="vs-sim-b1-class" className="sr-only">
                  Slot 1 blade class
                </label>
                <select
                  id="vs-sim-b1-class"
                  value={blade1Class}
                  onChange={(e) => setBlade1Class(e.target.value as BladeClassRankKey)}
                  className="w-full min-h-9 rounded-lg px-2.5 py-1.5 text-xs vs-input"
                >
                  {BLADE_DOMINANCE_ORDER.map((c, idx) => (
                    <option key={c} value={c}>
                      #{idx + 1} {c}
                    </option>
                  ))}
                </select>
                <label htmlFor="vs-sim-b1-mat" className="sr-only">
                  Slot 1 blade material
                </label>
                <select
                  id="vs-sim-b1-mat"
                  value={blade1Mat}
                  onChange={(e) => setBlade1Mat(e.target.value as BladeMaterial)}
                  className="w-full min-h-9 rounded-lg px-2.5 py-1.5 text-xs vs-input"
                >
                  {BLADE_MATERIALS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </>
            )}

            {simMode === 'shield' && (
              <>
                <label htmlFor="vs-sim-s1-mat" className="sr-only">
                  Slot 1 shield material
                </label>
                <select
                  id="vs-sim-s1-mat"
                  value={shield1Mat}
                  onChange={(e) => setShield1Mat(e.target.value as ShieldMaterial)}
                  className="w-full min-h-9 rounded-lg px-2.5 py-1.5 text-xs vs-input"
                >
                  {SHIELD_MATERIALS.map((m) => (
                    <option key={m} value={m}>
                      {m} Shield
                    </option>
                  ))}
                </select>
              </>
            )}

            {simMode === 'armor' && (
              <>
                <label htmlFor="vs-sim-a1-slot" className="sr-only">
                  Slot 1 armor piece
                </label>
                <select
                  id="vs-sim-a1-slot"
                  value={armor1Slot}
                  onChange={(e) => setArmor1Slot(e.target.value as ArmorSlotKey)}
                  className="w-full min-h-9 rounded-lg px-2.5 py-1.5 text-xs vs-input"
                >
                  {ARMOR_DOMINANCE_ORDER.map((s, idx) => (
                    <option key={s} value={s}>
                      #{idx + 1} {s} Armor
                    </option>
                  ))}
                </select>
                <label htmlFor="vs-sim-a1-mat" className="sr-only">
                  Slot 1 armor material
                </label>
                <select
                  id="vs-sim-a1-mat"
                  value={armor1Mat}
                  onChange={(e) => setArmor1Mat(e.target.value as ArmorMaterial)}
                  className="w-full min-h-9 rounded-lg px-2.5 py-1.5 text-xs vs-input"
                >
                  {ARMOR_MATERIALS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </>
            )}
          </div>

          {/* Slot 2 */}
          <div className="rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-2 min-w-0">
            <p className="font-mono text-[11px] font-bold uppercase text-[var(--accent-brass)]">
              Slot 2 (Second Item Selected)
            </p>
            {simMode === 'blade' && (
              <>
                <label htmlFor="vs-sim-b2-class" className="sr-only">
                  Slot 2 blade class
                </label>
                <select
                  id="vs-sim-b2-class"
                  value={blade2Class}
                  onChange={(e) => setBlade2Class(e.target.value as BladeClassRankKey)}
                  className="w-full min-h-9 rounded-lg px-2.5 py-1.5 text-xs vs-input"
                >
                  {BLADE_DOMINANCE_ORDER.map((c, idx) => (
                    <option key={c} value={c}>
                      #{idx + 1} {c}
                    </option>
                  ))}
                </select>
                <label htmlFor="vs-sim-b2-mat" className="sr-only">
                  Slot 2 blade material
                </label>
                <select
                  id="vs-sim-b2-mat"
                  value={blade2Mat}
                  onChange={(e) => setBlade2Mat(e.target.value as BladeMaterial)}
                  className="w-full min-h-9 rounded-lg px-2.5 py-1.5 text-xs vs-input"
                >
                  {BLADE_MATERIALS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </>
            )}

            {simMode === 'shield' && (
              <>
                <label htmlFor="vs-sim-s2-mat" className="sr-only">
                  Slot 2 shield material
                </label>
                <select
                  id="vs-sim-s2-mat"
                  value={shield2Mat}
                  onChange={(e) => setShield2Mat(e.target.value as ShieldMaterial)}
                  className="w-full min-h-9 rounded-lg px-2.5 py-1.5 text-xs vs-input"
                >
                  {SHIELD_MATERIALS.map((m) => (
                    <option key={m} value={m}>
                      {m} Shield
                    </option>
                  ))}
                </select>
              </>
            )}

            {simMode === 'armor' && (
              <>
                <label htmlFor="vs-sim-a2-slot" className="sr-only">
                  Slot 2 armor piece
                </label>
                <select
                  id="vs-sim-a2-slot"
                  value={armor2Slot}
                  onChange={(e) => setArmor2Slot(e.target.value as ArmorSlotKey)}
                  className="w-full min-h-9 rounded-lg px-2.5 py-1.5 text-xs vs-input"
                >
                  {ARMOR_DOMINANCE_ORDER.map((s, idx) => (
                    <option key={s} value={s}>
                      #{idx + 1} {s} Armor
                    </option>
                  ))}
                </select>
                <label htmlFor="vs-sim-a2-mat" className="sr-only">
                  Slot 2 armor material
                </label>
                <select
                  id="vs-sim-a2-mat"
                  value={armor2Mat}
                  onChange={(e) => setArmor2Mat(e.target.value as ArmorMaterial)}
                  className="w-full min-h-9 rounded-lg px-2.5 py-1.5 text-xs vs-input"
                >
                  {ARMOR_MATERIALS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </>
            )}
          </div>

          {/* Result Card */}
          <div
            role="status"
            aria-live="polite"
            className="rounded-xl vs-callout-brass p-3.5 space-y-2 min-w-0"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-bold uppercase text-[var(--ink-muted)]">
                Forged Output
              </span>
              <span
                className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold ${outcomeBadgeClass(activeResult.outcome)}`}
              >
                {outcomeLabel(activeResult.outcome)}
              </span>
            </div>
            <p className="font-display text-base font-bold text-[var(--ink-primary)]">
              {activeResult.resultMaterial} — {activeResult.resultCategoryLabel}
            </p>
            <p className="text-[11px] font-mono text-[var(--accent-steel)]">
              Workshop: {activeResult.requiredWorkshop}
            </p>
            <p className="text-[var(--ink-secondary)] leading-relaxed">{activeResult.explanation}</p>
          </div>
        </div>

        {/* 8 Strictly Ordered Blade -> Damascus Reference */}
        <div className="rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-2 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
              All 8 Cross-Type Blade → Damascus Recipes (Strict Slot 1 + Slot 2 Order)
            </h3>
            <span className="font-mono text-[11px] text-[var(--accent-brass)]">
              Requires Godhands (New Game+)
            </span>
          </div>
          <p className="text-[11px] text-[var(--ink-secondary)]">
            Blade Material Dominance (#1 beats #9):{' '}
            <strong className="text-[var(--ink-primary)]">
              1. Heavy Mace &gt; 2. Polearm &gt; 3. Great Axe &gt; 4. Great Sword &gt; 5. Crossbow &gt; 6. Axe/Mace &gt; 7. Sword &gt; 8. Staff &gt; 9. Dagger
            </strong>
          </p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {BLADE_DAMASCUS_FLUKES.map((f, idx) => (
              <div
                key={`${f.slot1Class}-${f.slot2Class}`}
                className="rounded-lg vs-card p-2.5 font-mono text-[11px] text-[var(--ink-primary)]"
              >
                <span className="text-[var(--accent-brass)] font-bold">#{idx + 1}:</span>{' '}
                {f.slot1Mat} {f.slot1Class}{' '}
                <span className="text-[var(--ink-muted)]">(Slot 1)</span> + {f.slot2Mat}{' '}
                {f.slot2Class} <span className="text-[var(--ink-muted)]">(Slot 2)</span> →{' '}
                <strong className="text-[var(--accent-crimson)]">Damascus</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. COMPLETE 6x6 SHIELD CHART & ARMOR UPGRADE / MORPH TABLES
         ===================================================================== */}
      <section
        id="forge-shield-armor-tables"
        tabIndex={-1}
        className="rounded-2xl vs-card p-5 space-y-4 scroll-mt-56 sm:scroll-mt-32 outline-none"
      >
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-brass)]">
            SHIELD &amp; ARMOR COMPLETE MATERIAL RULES
          </p>
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Complete 6×6 Shield Material Chart &amp; Armor Silver/Damascus Table
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 text-xs">
          {/* 6x6 Shield Table */}
          <div className="space-y-2 min-w-0">
            <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
              Shield Material Chart (Rows = Slot 1 · Columns = Slot 2)
            </h3>
            <div
              tabIndex={0}
              role="region"
              aria-label="6 by 6 Shield material combination chart"
              className="overflow-x-auto rounded-xl border border-[var(--border-subtle)]"
            >
              <table className="w-full min-w-[440px] text-center font-mono text-[11px]">
                <thead className="bg-[var(--surface-elevated)] border-b border-[var(--border-subtle)]">
                  <tr>
                    <th scope="col" className="px-2 py-2 text-left text-[var(--ink-muted)]">
                      Slot 1 \ Slot 2
                    </th>
                    {SHIELD_MATERIALS.map((col) => (
                      <th scope="col" key={col} className="px-2 py-2 text-[var(--ink-primary)]">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {SHIELD_MATERIALS.map((row) => (
                    <tr key={row}>
                      <th
                        scope="row"
                        className="px-2 py-1.5 text-left font-bold bg-[var(--surface-elevated)] text-[var(--ink-primary)]"
                      >
                        {row}
                      </th>
                      {SHIELD_MATERIALS.map((col) => {
                        const out = SHIELD_MATERIAL_MATRIX[row][col];
                        return (
                          <td key={col} className="px-1.5 py-1.5">
                            <span className={`inline-block rounded px-1.5 py-0.5 ${materialCellClass(out)}`}>
                              {out}
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-[var(--ink-secondary)]">
              Key highlights: <strong>Bronze (Slot 1) + Hagane (Slot 2) → Silver</strong> (reversing gives Hagane).{' '}
              <strong>Wood + Damascus</strong> (either order at Godhands) is the ONLY way to grow Damascus shields without spending two Damascus shields.
            </p>
          </div>

          {/* Armor Upgrade & Morph Reference */}
          <div className="space-y-3 min-w-0">
            <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
              Armor Dominance, Morphs &amp; 5 Silver/Damascus Upgrades
            </h3>
            <div className="rounded-xl bg-[var(--surface-elevated)] p-3 space-y-1.5">
              <p className="font-semibold text-[var(--ink-primary)]">
                Dominance: <span className="font-mono text-[var(--accent-brass)]">Leg &gt; Arm &gt; Body &gt; Helm</span>
              </p>
              <p className="text-[var(--ink-secondary)]">
                Cross-slot morphs (same tier): <strong>Helm+Body→Leg</strong> ·{' '}
                <strong>Helm+Leg→Arm</strong> · <strong>Helm+Arm→Body</strong> ·{' '}
                <strong>Body+Leg→Arm</strong> · <strong>Body+Arm→Helm</strong> ·{' '}
                <strong>Leg+Arm→Helm</strong>.
              </p>
            </div>
            <div className="space-y-1.5">
              {ARMOR_UPGRADE_RECIPES.map((r) => (
                <div
                  key={`${r.slot1}-${r.slot1Mat}-${r.slot2}-${r.slot2Mat}`}
                  className="rounded-lg bg-[var(--surface-elevated)] px-3 py-2 flex flex-wrap items-center justify-between gap-2"
                >
                  <span className="font-mono text-[11px] text-[var(--ink-primary)]">
                    {r.slot1Mat} {r.slot1} (Slot 1) + {r.slot2Mat} {r.slot2} (Slot 2) →{' '}
                    <strong
                      className={
                        r.resultMat === 'Damascus'
                          ? 'text-[var(--accent-crimson)]'
                          : 'text-[var(--accent-steel)]'
                      }
                    >
                      {r.resultMat}
                    </strong>
                  </span>
                  <span className="rounded px-2 py-0.5 font-mono text-[10px] vs-badge-brass">
                    {r.eitherOrder ? 'Either Order (Junction Point+)' : 'Strict Order (Godhands)'}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-[var(--accent-crimson)] font-medium">
              Downgrade Traps: Same-slot Silver + Damascus drops to Hagane, and Hagane Body + Silver Body drops all the way to Iron!
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. ALL 10 WEAPON CLASSES — ULTIMATE BLADE LADDERS
         ===================================================================== */}
      <section
        id="forge-blade-ladders"
        tabIndex={-1}
        className="rounded-2xl vs-card p-5 space-y-4 scroll-mt-56 sm:scroll-mt-32 outline-none"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-brass)]">
              ALL 10 WEAPON CLASSES · FORGEABLE CAPS VS. DROP-ONLY ULTIMATES
            </p>
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Ultimate Blade Combination Ladders ({filteredLadders.length} / 10)
            </h2>
          </div>
          <div className="min-w-[210px] flex-1 sm:max-w-xs">
            <label htmlFor="vs-ladder-search" className="sr-only">
              Filter ultimate blade ladders
            </label>
            <input
              id="vs-ladder-search"
              type="search"
              value={ladderQuery}
              onChange={(e) => setLadderQuery(e.target.value)}
              placeholder="Filter Holy Win, Rhomphaia, Brandestoc, Halberd…"
              className="w-full min-h-9 rounded-lg px-3 py-1.5 text-xs vs-input"
            />
          </div>
        </div>

        {filteredLadders.length === 0 ? (
          <p role="status" className="rounded-xl bg-[var(--surface-elevated)] p-4 text-center text-xs text-[var(--ink-muted)]">
            No matching weapon ladders found.
          </p>
        ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 text-xs">
          {filteredLadders.map((item) => (
            <article
              key={item.id}
              className="rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-1.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                  {item.weaponClass} → {item.ultimateBlade}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  <span className="rounded px-2 py-0.5 font-mono text-[10px] vs-badge-brass">
                    Dominance #{item.dominanceRank}
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      item.forgeable ? 'vs-badge-verdigris' : 'vs-badge-crimson'
                    }`}
                  >
                    {item.forgeable ? 'Forgeable' : 'Drop Only'}
                  </span>
                </div>
              </div>
              <p className="font-mono text-[11px] text-[var(--accent-steel)]">{item.finalChain}</p>
              <p className="text-[var(--ink-secondary)] leading-relaxed">{item.acquisitionNote}</p>
            </article>
          ))}
        </div>
        )}
      </section>

      {/* =====================================================================
          4. SHORTEST DREAD SHIELD, DREAD ARMOR & HOPLITE (+29 INT) ROUTES
         ===================================================================== */}
      <section
        id="forge-defense-routes"
        tabIndex={-1}
        className="rounded-2xl vs-card p-5 space-y-4 scroll-mt-56 sm:scroll-mt-32 outline-none"
      >
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-brass)]">
            ENDGAME DEFENSE &amp; CLASS/AFFINITY COMBINATION MATH
          </p>
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Shortest Dread Shield, Dread Armor &amp; High-INT Hoplite Routes
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 text-xs">
          {ULTIMATE_DEFENSE_ROUTES.map((route) => (
            <article
              key={route.id}
              className="rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                  {route.title}
                </h3>
                <span className="rounded px-2 py-0.5 font-mono text-[10px] font-semibold vs-badge-verdigris">
                  {route.badge}
                </span>
              </div>
              <p className="font-mono text-[11px] text-[var(--accent-steel)]">{route.ladder}</p>
              <p className="text-[var(--ink-secondary)] leading-relaxed">{route.shortestPath}</p>
              <p className="rounded-lg vs-callout-crimson px-2.5 py-1.5 text-[11px] text-[var(--ink-primary)]">
                <strong>Warning:</strong> {route.keyWarning}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================================================
          5. ALL 7 TRAINING DUMMIES (100 CAP) & BEAMUP COMBAT / SPELL RULES
         ===================================================================== */}
      <section
        id="forge-dummies-combat"
        tabIndex={-1}
        className="rounded-2xl vs-card p-5 space-y-4 scroll-mt-56 sm:scroll-mt-32 outline-none"
      >
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-brass)]">
            100 STAT CAP · SINGLE UNCHAINED HITS · SPELL STACKING &amp; MANABREAKER
          </p>
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            All 7 Training Dummies &amp; Combat / Magic Reference
          </h2>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-label="All 7 Vagrant Story training dummies"
          className="overflow-x-auto rounded-xl border border-[var(--border-subtle)]"
        >
          <table className="w-full min-w-[560px] text-left text-xs">
            <thead className="bg-[var(--surface-elevated)] border-b border-[var(--border-subtle)] font-mono text-[11px] uppercase text-[var(--ink-muted)]">
              <tr>
                <th scope="col" className="px-3 py-2">Class Trained</th>
                <th scope="col" className="px-3 py-2">Area &amp; Room</th>
                <th scope="col" className="px-3 py-2">Unlock Condition</th>
                <th scope="col" className="px-3 py-2">Affinity Trained</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {TRAINING_DUMMIES_DATA.map((d) => (
                <tr key={d.id}>
                  <td className="px-3 py-2 font-semibold text-[var(--ink-primary)]">{d.enemyClass}</td>
                  <td className="px-3 py-2 text-[var(--ink-secondary)]">{d.roomAndArea}</td>
                  <td className="px-3 py-2 text-[var(--ink-muted)]">{d.unlockCondition}</td>
                  <td className="px-3 py-2 font-mono text-[11px] text-[var(--accent-steel)]">
                    {d.affinityTrained}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 text-xs">
          {COMBAT_DEEP_RULES.map((r) => (
            <article key={r.id} className="rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                  {r.title}
                </h3>
                <span className="rounded px-2 py-0.5 font-mono text-[10px] vs-badge-steel">
                  {r.badge}
                </span>
              </div>
              <p className="font-mono text-[11px] text-[var(--accent-brass)]">{r.formula}</p>
              <p className="text-[var(--ink-secondary)] leading-relaxed">{r.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================================================
          6. IRON MAIDEN B1-B3 COMPLETE KEY CHAIN, ROUTES & LOW-HP FARM TABLE
         ===================================================================== */}
      <section
        id="forge-iron-maiden"
        tabIndex={-1}
        className="rounded-2xl vs-card p-5 space-y-4 scroll-mt-56 sm:scroll-mt-32 outline-none"
      >
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-crimson)]">
            NEW GAME+ ENDGAME DUNGEON · 49 ROOMS (23 B1 + 22 B2 + 4 B3)
          </p>
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Iron Maiden B1–B3 Key Chain, Fog-Maze Routes &amp; 9 Low-HP Drop Rooms
          </h2>
        </div>

        <div className="rounded-xl vs-callout-crimson p-3 text-xs text-[var(--ink-primary)]">
          <strong>Impalement Soft-Lock Warning:</strong> Always hold BOTH the{' '}
          <strong>Steel Key</strong> (opens Hanging → Impalement) and the{' '}
          <strong>Platinum Key</strong> (opens Impalement → Knotting) before unlocking Hanging —
          dropping into Impalement without the Platinum Key traps you unless you land a tricky diagonal
          crate-corner climb back up.
        </div>

        {/* Key Chain */}
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3 text-xs">
          {IRON_MAIDEN_KEY_CHAIN.map((k) => (
            <div key={k.step} className="rounded-xl bg-[var(--surface-elevated)] p-3 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-[var(--accent-brass)]">
                  Step {k.step} · {k.keyOrSigil}
                </span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                    k.cycle === 'New Game+ Only' ? 'vs-badge-crimson' : 'vs-badge-verdigris'
                  }`}
                >
                  {k.cycle}
                </span>
              </div>
              <p className="text-[11px] text-[var(--ink-muted)]">Source: {k.source}</p>
              <p className="text-[var(--ink-secondary)]">Opens: {k.opensDoor}</p>
            </div>
          ))}
        </div>

        {/* B2 & B3 Directional Route Cards */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3 text-xs">
          {IRON_MAIDEN_B2_ROUTES.map((plan) => (
            <article key={plan.id} className="rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                  {plan.title}
                </h3>
                <span className="rounded px-2 py-0.5 font-mono text-[10px] vs-badge-brass">
                  {plan.badge}
                </span>
              </div>
              <ol className="space-y-1 text-[var(--ink-secondary)]">
                {plan.steps.map((st) => (
                  <li key={st}>
                    <SpoilerText text={st} spoilerSafe={spoilerSafe} />
                  </li>
                ))}
              </ol>
              <p className="rounded-lg vs-card px-2.5 py-1.5 text-[11px] text-[var(--ink-muted)]">
                {plan.note}
              </p>
            </article>
          ))}
        </div>

        {/* All 9 Low-HP (<=149 HP) B2 Rooms */}
        <div className="space-y-2 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
              All 9 Low-HP (149 HP or Less) Iron Maiden B2 Crusader Rooms
            </h3>
            <span className="font-mono text-[11px] text-[var(--accent-steel)]">
              Lower HP safely with Crimson Pain, Break Arts, or traps (traps stop at 1 HP)
            </span>
          </div>
          <div
            tabIndex={0}
            role="region"
            aria-label="Iron Maiden B2 low-HP Crusader drops"
            className="overflow-x-auto rounded-xl border border-[var(--border-subtle)]"
          >
            <table className="w-full min-w-[600px] text-left text-xs">
              <thead className="bg-[var(--surface-elevated)] border-b border-[var(--border-subtle)] font-mono text-[11px] uppercase text-[var(--ink-muted)]">
                <tr>
                  <th scope="col" className="px-3 py-2">B2 Room</th>
                  <th scope="col" className="px-3 py-2">Crusader</th>
                  <th scope="col" className="px-3 py-2">Weapon &amp; Material</th>
                  <th scope="col" className="px-3 py-2">Grip &amp; Socketed Gems</th>
                  <th scope="col" className="px-3 py-2">Drop Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {IRON_MAIDEN_LOW_HP_ROOMS.map((r) => (
                  <tr key={r.id}>
                    <td className="px-3 py-2 font-semibold text-[var(--ink-primary)]">{r.room}</td>
                    <td className="px-3 py-2 text-[var(--ink-secondary)]">{r.enemy}</td>
                    <td className="px-3 py-2 font-semibold text-[var(--accent-crimson)]">
                      {r.weaponAndMaterial}
                    </td>
                    <td className="px-3 py-2 text-[var(--ink-secondary)]">{r.gripAndGems}</td>
                    <td className="px-3 py-2 font-mono text-[11px]">
                      <span
                        className={`rounded px-2 py-0.5 ${
                          r.priority === 'top'
                            ? 'vs-badge-crimson font-bold'
                            : r.priority === 'spiral-hilt'
                              ? 'vs-badge-brass font-semibold'
                              : 'vs-badge-steel'
                        }`}
                      >
                        {r.dropRate}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
