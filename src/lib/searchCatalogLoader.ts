import type { SearchDoc } from '../components/ui/CommandPalette';

let cachedDeepDocs: readonly SearchDoc[] | null = null;
let loadPromise: Promise<readonly SearchDoc[]> | null = null;

/**
 * Lazily loads deep forge/Iron Maiden search docs ONLY when CommandPalette opens,
 * keeping cold-load impact strictly at 0 B.
 */
export function ensureForgeSearchDocsLoaded(): Promise<readonly SearchDoc[]> {
  if (cachedDeepDocs) return Promise.resolve(cachedDeepDocs);
  if (loadPromise) return loadPromise;

  loadPromise = import('../data/forgeCombinationDeep')
    .then((mod) => {
      cachedDeepDocs = mod.buildForgeCombinationSearchDocs();
      return cachedDeepDocs;
    })
    .catch((err: unknown) => {
      loadPromise = null;
      throw err;
    });

  return loadPromise;
}

export function getCachedForgeSearchDocs(): readonly SearchDoc[] {
  return cachedDeepDocs ?? [];
}
