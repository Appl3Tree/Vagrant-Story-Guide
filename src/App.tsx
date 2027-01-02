import { useCallback, useEffect, useMemo, useState } from 'react';
import type { CompanionState, NavTabId, PhaseId } from './types/guide';
import {
  COMPANION_STORAGE_KEY,
  GUIDE_SUBTITLE,
  GUIDE_TITLE,
  NAV_TABS,
  PHASE_META,
} from './data/guideMeta';
import { ALL_TRACKABLES, TRACKABLE_LABELS } from './data/trackables';
import { TRICKY_MAP_ROOMS, WALKTHROUGH_STOPS } from './data/walkthroughData';
import { useGuideProgress } from './hooks/useGuideProgress';
import { computeProgress } from './lib/progressAndGate';
import { formatSpoilerText } from './lib/spoilerText';
import { AuthSyncModal } from './components/ui/AuthSyncModal';
import { SyncConflictModal } from './components/ui/SyncConflictModal';
import { CommandPalette, type SearchDoc } from './components/ui/CommandPalette';
import { HubView } from './components/views/HubView';
import { WalkthroughView } from './components/views/WalkthroughView';
import { WorkshopsGearView } from './components/views/WorkshopsGearView';
import { CombatMagicView } from './components/views/CombatMagicView';
import { BossesVersionsView } from './components/views/BossesVersionsView';
import { TitlesRaView } from './components/views/TitlesRaView';
import { NotesView } from './components/views/NotesView';

const DEFAULT_COMPANION: CompanionState = {
  activeTab: 'hub',
  activePhaseFilter: 'all',
  showOnlyMissablesAndNGPlus: false,
};

function loadCompanion(): CompanionState {
  try {
    const raw = window.localStorage.getItem(COMPANION_STORAGE_KEY);
    if (!raw) return DEFAULT_COMPANION;
    const parsed = JSON.parse(raw) as Partial<CompanionState>;
    const validTab = NAV_TABS.some((t) => t.id === parsed.activeTab)
      ? (parsed.activeTab as NavTabId)
      : 'hub';
    const validFilter =
      parsed.activePhaseFilter === 'all' || PHASE_META.some((p) => p.id === parsed.activePhaseFilter)
        ? (parsed.activePhaseFilter as PhaseId | 'all')
        : 'all';
    return {
      activeTab: validTab,
      activePhaseFilter: validFilter,
      showOnlyMissablesAndNGPlus: Boolean(parsed.showOnlyMissablesAndNGPlus),
    };
  } catch {
    return DEFAULT_COMPANION;
  }
}

const STATIC_SEARCH_DOCS: SearchDoc[] = [
  {
    id: 'search-bosses-versions',
    title: 'New Game+ Superbosses, Regional Differences & Container Tips',
    subtitle: 'Wyvern Queen 15 INT, Iron Maiden B2–B3, Japanese vs. North American balance, Container forced-save warning',
    category: 'BOSSES & VERSIONS',
    tab: 'bosses-versions',
    keywords: 'superboss wyvern queen dark dragon ravana death ogre zombie damascus crab golem jp pal 50hz container pocketstation',
  },
  {
    id: 'search-damascus-forge',
    title: 'All 6 Workshops, Damascus Forging Recipes & Gem Facts',
    subtitle: 'Godhands (all 7 materials), no lower-metal Damascus shield recipe, Arturos (+30 all), Hoplite +29 INT',
    category: 'WORKSHOPS',
    tab: 'workshops-gear',
    keywords: 'godhands metal works junction point keanes magic hammer work of art damascus holy win excalibur rhomphaia arturos marlboro behemoth',
  },
  {
    id: 'search-risk-magic',
    title: 'RISK Rules, Phantom Points, 28 Battle Abilities, 40 Break Arts & 51 Spells',
    subtitle: 'Chain RISK growth, Crossbow half PP, Riskbreak, Teleportation (Lich), Banish ~5.1% (13/255) from Harpy',
    category: 'COMBAT & MAGIC',
    tab: 'combat-magic',
    keywords: 'risk phantom points pp chain defense break arts grimoire banish teleportation herakles degenerate prostasia analyze evasion',
  },
  {
    id: 'search-gmb-ra',
    title: '32 Titles, Grand Master Breaker (100M + #01–#16) & RetroAchievements',
    subtitle: 'Conqueror of Time North American quirk, Attacks vs. Kills, SLUS-01040 only, post-boss stat-wheel Rank skips',
    category: '32 TITLES & ACHIEVEMENTS',
    tab: 'titles-ra',
    keywords: 'grand master breaker gmb 100000000 retroachievements slus-01040 fresh wanderer wyrding conqueror of time blood-thirsty hunter master of arms',
  },
  {
    id: 'search-journal',
    title: 'Riskbreaker’s Journal — Run Tracker, Notes & Backup Files',
    subtitle: 'Track playthroughs, Score and Rank, 361 map rooms, 52 chests, notes, backup files, and cloud sync',
    category: 'JOURNAL',
    tab: 'notes',
    keywords: 'notes journal tracker backup save load export import cloud sync reset',
  },
];

export default function App() {
  const {
    state,
    user,
    syncStatus,
    syncError,
    conflict,
    isFirebaseConfigured,
    toggleItem,
    setTheme,
    setRegionMode,
    setGuideMode,
    setSpoilerSafe,
    setNotes,
    setLastVisitedStop,
    replaceState,
    resetProgress,
    resolveConflict,
    forcePushCloud,
    ensureAuthSubscribed,
  } = useGuideProgress();

  const [companion, setCompanion] = useState<CompanionState>(loadCompanion);
  const [focusTarget, setFocusTarget] = useState<{ id: string; seq: number } | undefined>(undefined);
  const [authOpen, setAuthOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const openAuthModal = useCallback(() => {
    ensureAuthSubscribed();
    setPaletteOpen(false);
    setAuthOpen(true);
  }, [ensureAuthSubscribed]);

  useEffect(() => {
    if (conflict) {
      setAuthOpen(false);
      setPaletteOpen(false);
    }
  }, [conflict]);

  useEffect(() => {
    try {
      window.localStorage.setItem(COMPANION_STORAGE_KEY, JSON.stringify(companion));
    } catch {
      // Ignore storage errors
    }
  }, [companion]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (conflict) return;
        setAuthOpen(false);
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [conflict]);

  const progress = useMemo(() => computeProgress(state.checked), [state.checked]);

  const searchDocs = useMemo<SearchDoc[]>(() => {
    const docs: SearchDoc[] = [...STATIC_SEARCH_DOCS];
    for (const stop of WALKTHROUGH_STOPS) {
      docs.push({
        id: `search-${stop.id}`,
        title: stop.spoilerTitle ? `${stop.order}. ${stop.spoilerTitle}` : `${stop.order}. ${stop.title}`,
        subtitle: `${stop.phaseLabel} · ${stop.zoneBadge} — ${stop.summary}`,
        category: 'Walkthrough',
        tab: 'walkthrough',
        stopId: stop.id,
        keywords: [
          stop.phaseId,
          stop.warningNote ?? '',
          stop.steps.join(' '),
          (stop.roomRoute ?? []).join(' '),
          (stop.puzzles ?? []).map((pz) => `${pz.room} ${pz.solution}`).join(' '),
          (stop.chests ?? []).map((ch) => `${ch.room} ${ch.contents}`).join(' '),
          stop.pickups.map((p) => `${p.name} ${p.location}`).join(' '),
          stop.boss ? `${stop.boss.name} ${stop.boss.zoneAndClass}` : '',
          (stop.bosses ?? []).map((b) => `${b.name} ${b.zoneAndClass}`).join(' '),
        ].join(' '),
      });
    }
    for (const rm of TRICKY_MAP_ROOMS) {
      docs.push({
        id: `search-${rm.id}`,
        title: `Map Trap: ${rm.zone}`,
        subtitle: `${rm.roomOrCondition} — ${rm.whyMissed}`,
        category: '100% MAP',
        tab: 'walkthrough',
        stopId: rm.id,
        keywords: '361 52 chests map completion',
      });
    }
    ALL_TRACKABLES.forEach((t, idx) => {
      if (t.category === 'walkthrough' || t.category === 'map') return;
      docs.push({
        id: `search-trackable-${idx}`,
        title: t.label,
        subtitle: `Jump to ${t.tab} checklist`,
        category: t.category.toUpperCase(),
        tab: t.tab,
        keywords: t.category,
      });
    });
    return docs;
  }, []);

  const navigateTab = useCallback(
    (tab: NavTabId, targetId?: string) => {
      setCompanion((prev) => ({
        ...prev,
        activeTab: tab,
        ...(targetId ? { activePhaseFilter: 'all', showOnlyMissablesAndNGPlus: false } : {}),
      }));
      if (targetId) {
        setFocusTarget((prev) => ({ id: targetId, seq: (prev?.seq ?? 0) + 1 }));
        if (targetId.startsWith('wt-')) setLastVisitedStop(targetId);
      } else {
        setFocusTarget(undefined);
      }
    },
    [setLastVisitedStop],
  );

  const labelForId = useCallback(
    (id: string) => {
      const rawLabel = Object.prototype.hasOwnProperty.call(TRACKABLE_LABELS, id) ? TRACKABLE_LABELS[id] : id;
      return formatSpoilerText(rawLabel, state.preferences.spoilerSafe);
    },
    [state.preferences.spoilerSafe],
  );

  const anyModalOpen = Boolean(conflict) || authOpen || paletteOpen;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 rounded-lg px-3 py-2 text-xs font-semibold vs-skip-link"
      >
        Skip to main content
      </a>

      <header inert={anyModalOpen} className="sticky top-0 z-40 vs-topbar border-b border-[var(--border-subtle)]">
        <div className="mx-auto max-w-7xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href="https://appl3tree.github.io/FF-Guides/"
              className="btn-secondary min-h-9 inline-flex items-center rounded-lg px-2.5 py-1.5 text-xs font-mono font-semibold shrink-0"
              title="Back to Final Fantasy 100% Guides Hub"
            >
              ← FF Hub
            </a>
            <div className="min-w-0">
              <h1 className="font-display text-base sm:text-lg font-bold text-[var(--ink-primary)] truncate">
                {GUIDE_TITLE}
              </h1>
              <p className="text-[11px] text-[var(--ink-muted)] truncate hidden sm:block">{GUIDE_SUBTITLE}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="hidden md:inline-flex items-center rounded-lg px-2.5 py-1.5 text-xs font-mono font-bold vs-badge-brass">
              {progress.percent}% ({progress.done}/{progress.total})
            </span>

            <button
              type="button"
              onClick={() => {
                setAuthOpen(false);
                setPaletteOpen(true);
              }}
              className="btn-secondary min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold"
              aria-label="Open global search (Ctrl+K)"
            >
              Search <span className="font-mono text-[10px] ml-1">Ctrl+K</span>
            </button>

            <button
              type="button"
              onClick={() => setSpoilerSafe(!state.preferences.spoilerSafe)}
              aria-pressed={state.preferences.spoilerSafe}
              className={`min-h-9 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                state.preferences.spoilerSafe ? 'vs-badge-brass' : 'btn-secondary'
              }`}
            >
              {state.preferences.spoilerSafe ? 'Spoilers: Safe' : 'Spoilers: Shown'}
            </button>

            <button
              type="button"
              onClick={() => setTheme(state.preferences.theme === 'dark' ? 'light' : 'dark')}
              className="btn-secondary min-h-9 rounded-lg px-2.5 py-1.5 text-xs font-semibold"
              aria-label="Toggle dark or light theme"
            >
              {state.preferences.theme === 'dark' ? 'Light' : 'Dark'}
            </button>

            <button
              type="button"
              onClick={openAuthModal}
              className="btn-primary min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold"
            >
              {user
                ? syncStatus === 'syncing'
                  ? 'Syncing…'
                  : syncStatus === 'conflict'
                    ? 'Sync Conflict'
                    : syncStatus === 'error'
                      ? 'Sync Issue'
                      : 'Cloud Account'
                : 'Cloud Sync'}
            </button>
          </div>
        </div>

        <nav
          aria-label="Vagrant Story Guide Sections"
          className="mx-auto max-w-7xl px-4 pb-2.5 flex items-center gap-1.5 overflow-x-auto"
        >
          {NAV_TABS.map((tab) => {
            const active = companion.activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => navigateTab(tab.id)}
                className={`shrink-0 min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  active ? 'tab-pill-active' : 'btn-ghost'
                }`}
              >
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      </header>

      <main id="main-content" tabIndex={-1} inert={anyModalOpen} className="flex-1 mx-auto w-full max-w-7xl px-4 py-6 outline-none">
        {companion.activeTab === 'hub' && (
          <HubView
            checked={state.checked}
            regionMode={state.preferences.regionMode}
            guideMode={state.preferences.guideMode}
            spoilerSafe={state.preferences.spoilerSafe}
            lastVisitedStopId={state.lastVisitedStopId}
            onSetRegionMode={setRegionMode}
            onSetGuideMode={setGuideMode}
            onNavigateTab={navigateTab}
          />
        )}
        {companion.activeTab === 'walkthrough' && (
          <WalkthroughView
            checked={state.checked}
            guideMode={state.preferences.guideMode}
            spoilerSafe={state.preferences.spoilerSafe}
            phaseFilter={companion.activePhaseFilter}
            showOnlyMissablesAndNGPlus={companion.showOnlyMissablesAndNGPlus}
            focusTarget={focusTarget}
            lastVisitedStopId={state.lastVisitedStopId}
            onSetPhaseFilter={(f) => {
              setFocusTarget(undefined);
              setCompanion((p) => ({ ...p, activePhaseFilter: f }));
            }}
            onSetShowOnlyMissablesAndNGPlus={(v) => {
              setFocusTarget(undefined);
              setCompanion((p) => ({ ...p, showOnlyMissablesAndNGPlus: v }));
            }}
            onToggleItem={toggleItem}
            onVisitStop={setLastVisitedStop}
          />
        )}
        {companion.activeTab === 'workshops-gear' && (
          <WorkshopsGearView
            checked={state.checked}
            spoilerSafe={state.preferences.spoilerSafe}
            focusTarget={focusTarget}
            onToggleItem={toggleItem}
          />
        )}
        {companion.activeTab === 'combat-magic' && (
          <CombatMagicView checked={state.checked} onToggleItem={toggleItem} />
        )}
        {companion.activeTab === 'bosses-versions' && (
          <BossesVersionsView spoilerSafe={state.preferences.spoilerSafe} />
        )}
        {companion.activeTab === 'titles-ra' && (
          <TitlesRaView
            checked={state.checked}
            spoilerSafe={state.preferences.spoilerSafe}
            onToggleItem={toggleItem}
          />
        )}
        {companion.activeTab === 'notes' && (
          <NotesView
            state={state}
            ownerUid={user?.uid}
            onSetNotes={setNotes}
            onImportState={replaceState}
            onResetProgress={resetProgress}
            onOpenAuth={openAuthModal}
          />
        )}
      </main>

      <footer inert={anyModalOpen} className="border-t border-[var(--border-subtle)] py-5 text-center text-xs text-[var(--ink-muted)]">
        <p>
          Vagrant Story — 100% Riskbreaker’s Grimoire (Ivalice Alliance) · Part of the{' '}
          <a href="https://appl3tree.github.io/FF-Guides/" className="underline hover:text-[var(--accent-brass)]">
            Final Fantasy 100% Guides Suite
          </a>
        </p>
      </footer>

      <AuthSyncModal
        open={authOpen && !conflict}
        onClose={() => setAuthOpen(false)}
        user={user}
        syncStatus={syncStatus}
        syncError={syncError}
        isFirebaseConfigured={isFirebaseConfigured}
        onForceSync={forcePushCloud}
      />

      <SyncConflictModal conflict={conflict} labelForId={labelForId} onResolve={resolveConflict} />

      <CommandPalette
        open={paletteOpen && !conflict}
        onClose={() => setPaletteOpen(false)}
        docs={searchDocs}
        spoilerSafe={state.preferences.spoilerSafe}
        onNavigate={navigateTab}
      />
    </div>
  );
}
