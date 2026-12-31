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
