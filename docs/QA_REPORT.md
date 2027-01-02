# QA & Browser Verification Report — `Vagrant-Story-Guide` (`vagrant-story`)

## 1. Automated Verification Gates (Post-Final-Edit)
- **`npm run typecheck` (`tsc -b`):** PASS (0 errors)
- **`npm run lint` (`eslint .`):** PASS (0 warnings, 0 errors)
- **`npm test` (`vitest run`):** PASS — 4 test files, **6/6 tests passed**.
- **`npm run audit:data`:** PASS — 16 Stops, 7 Map Traps, 6 Workshops, 5 Ultimate Gear, 10 Break Art sets (40 arts), 5 Grimoire groups (50+1 spells), 23 Title groups (all 32 Titles) = **72 unique trackables aligned 1:1 with `firestore.rules`**.
- **`npm run audit:missables`:** PASS — 361 countable rooms / 99% Atrium display, 52 chests (incl. 2 Gallows chests), NG+ Misc. Item wipe, Iron Maiden B2 Strappado loop, no lower-metal Damascus shield recipe, Marlboro/Behemoth gem debunk, GMB `100M + #01–#16`, Conqueror of Time NA quirk, Container forced-save trap, RA `#11275` NA `SLUS-01040` & Rank-skip warning, JP *Raging Ache*/*Instill* nerf, and **0 unredacted spoiler leaks**.
- **`npm run audit:search`:** PASS — all 20 search probes present & all 4 lazy chunks + `firebase` strictly isolated in `dist/assets/index-*.js`.
- **`npm run build` + `scripts/postbuild.mjs`:** PASS — `dist/index.html` + `dist/404.html` verified, 10-directive strict parsed CSP verified, `0 B` cold load of lazy chunks and Firebase SDK.

## 2. Real Headless Chromium QA (`vite preview` @ `127.0.0.1:4199`)
- **Viewports Verified:** Desktop (`1440x900` Dark & Light), Tablet (`768x1024`), Mobile (`390x844`), Narrow Mobile (`320x844`).
- **Spoiler-Safe Audit:** **0 leaks** of `Guildenstern`, `Dark Angel`, or `Asura` across all 7 tabs in `innerText`, `[aria-label]`, `[placeholder]`, and `CommandPalette` search index.
- **Visual SVG Inspection:** All 3 custom inline SVGs (`LeaMondeLoopSchematic`, `WorkshopAndDamascusSchematic`, `CombatRiskAndChainSchematic`) inspected in Dark & Light modes — calm Valendia vellum & crypt stone visual hierarchy, zero overlap, zero clipping.
- **Runtime Errors:** **0 console errors · 0 uncaught page errors · 0 failed asset/network requests.**

---

## 3. T3-14 GameFAQs Deepening Verification (Post-Final-Edit, 2027-01-01)

### Automated Verification Gates
- **`npm run typecheck` (`tsc -b`):** PASS (0 errors)
- **`npm run lint` (`eslint .`):** PASS (0 warnings, 0 errors)
- **`npm test` (`vitest run`):** PASS — 5 test files, **14/14 tests passed** (including exhaustive 576/576 `\MENU\ARMOR.SYD` cell parity, Blade exception, Iron Maiden B1 key chain, pure-leaf AST check, spoiler-probing CommandPalette test, and repo-wide plain 13+ voice guard).
- **`npm run build` + `scripts/postbuild.mjs`:** PASS — `forge-combination-deep-*.js` (`36.69 kB` / `12.05 kB` gzip) + `ForgeCombinationDeepPanel-*.js` (`26.25 kB` / `5.54 kB` gzip) isolated at `0 B` cold load; `dist/404.html` byte-identical to `dist/index.html`; strict 10-directive CSP (`style-src 'self'`, `font-src 'self'`, `object-src 'none'`, zero `'unsafe-inline'`/`'unsafe-eval'`).
- **`npm run audit:ci`:** PASS — `audit:data --dist` (72 canonical trackables exact bidirectional parity with `firestore.rules`, 0 inline styles, pure leaf chunks, HTML-seeded transitive cold-load AST walk), `audit:missables` (0 spoiler leaks across all `src/` + `index.html`), `audit:search` (26/26 probes, 5 lazy chunks + `firebase` isolated).
- **`node ff-guides-orchestration/scripts/audit-player-voice.mjs Vagrant-Story-Guide --check`:** PASS — **0 copy candidates**.

### Real Managed Headless Chromium QA (`vite preview` @ `127.0.0.1:4214`)
- **Viewports Verified (Zero Horizontal Overflow):** Desktop `1440×900` (`1440/1440`, Dark & Light), Tablet `768×1024` (`768/768`), Mobile `390×844` (`390/390`), Narrow Mobile `320×844` (`320/320`).
- **Cold-Load & Lazy-Chunk Proof:** Fresh `localStorage.clear()` Hub load fetched `0` lazy chunks (`coldLazyLeaks: []`, `firebaseLoadedAtAll: false`); opening `CommandPalette` dynamically fetched `forge-combination-deep-*.js` (`forgeChunkLoadedOnPalette: true`); deep-linking `"Shortest Damascus Dread Shield Path"` switched to Workshops & Gear and cleared the sticky header on both desktop and mobile (`clearedHeader: true`).
- **Interactive Simulator & Filter Proof:** Verified `Bronze + Hagane Shield → Silver (UPGRADE)`, `Leather Helm + Silver Helm → Hagane (Silver-destroying trap)`, `Iron Polearm + Silver Great Sword → Silver (Reversed slot order warning)`, Blade Ladder empty state (`No matching weapon ladders found.`), and `Brandestoc` (`1 / 10`).
- **Spoiler-Safe & SVG Visual Proof:** `0` spoiler leaks across all 7 tabs and CommandPalette probes; `getBBox()` programmatic check across all 48 `<text>` elements in `LeaMondeLoopSchematic`, `WorkshopAndDamascusSchematic` (`viewBox="0 0 920 232"`), and `CombatRiskAndChainSchematic` reported `clips: []`; visual screenshot inspection confirmed clean margins in Dark & Light modes.
- **Runtime Errors:** **0 console errors · 0 uncaught page errors · 0 failed asset/network requests.**
