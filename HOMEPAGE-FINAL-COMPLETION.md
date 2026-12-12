# Homepage Phase 04 completion tracker

| ID | Requirement | Status | Evidence | Remaining issue |
|---|---|---|---|---|
| NAV-01 | Reference navbar geometry | VERIFIED | 1280px max-width, 68px height, transparent initial -> frosted floating pill on scroll (`x:170, y:14, w:1280, h:68`) | None |
| NAV-02 | Navbar scroll transition | VERIFIED | Single fixed `.hp-nav-wrap` transitioning smoothly on scroll; verified in Chrome & WebKit | None |
| NAV-03 | Mobile navbar | VERIFIED | Mobile drawer & menu button verified at 390x844 in `verify.mjs` | None |
| HERO-01 | Typography and geometry | VERIFIED | Inter 200/700 contrast loaded via `next/font/google`; 46px headline, 40px buttons | None |
| HERO-02 | Background composition | VERIFIED | Pastel mint/ice/lavender + fluted vertical glass columns + electric-blue radial glow | None |
| HERO-03 | Independent visual motion | VERIFIED | Animated course progress bar, SVG learning curve draw & pulse, sequential workflow steps | None |
| HERO-04 | Workflow animation | VERIFIED | Sequential `Design -> Prepare -> Print -> Review` active step highlight | None |
| HERO-05 | Finished-product visual | VERIFIED | `finished-print.webp` integrated & decoded | None |
| SHOW-01 | Main showcase detail | VERIFIED | 3-column learning studio with interactive sidebar, lesson preview, CAD SVG, material bars, product gallery | None |
| SHOW-02 | Internal showcase motion | VERIFIED | Independent internal graphics and scroll-linked arrival | None |
| SHOW-03 | Hero-to-showcase transition | VERIFIED | Continuous scroll-linked `animation-timeline: view()` + JS `--scroll-progress` fallback | None |
| TAB-01 | Fundamentals panel | VERIFIED | Deep navy/blue/cyan gradient + fluted texture + printer calibration widget | None |
| TAB-02 | Design panel | VERIFIED | Crimson/orange gradient + fluted texture + CAD tolerance widget + `learning-cad.webp` | None |
| TAB-03 | Printing panel | VERIFIED | Forest/emerald gradient + fluted texture + slicer/thermal widget + `learning-print.webp` | None |
| TAB-04 | Business panel | VERIFIED | Plum/magenta gradient + fluted texture + batch plan widget + `manufacturing-studio.webp` | None |
| TAB-05 | Layered transitions | VERIFIED | Coordinated copy + visual entrance animations without height jump or white flash | None |
| AUD-01 | Unique audience photography | VERIFIED | Four distinct WebP photographs decoded across all audience tabs | None |
| AUD-02 | Audience transitions | VERIFIED | Coordinated image fade + overlapping white card slide-in | None |
| DARK-01 | Cinematic environment | VERIFIED | `#050508` background, starfield, 820px blue eclipse orb | None |
| DARK-02 | Main technical animation | VERIFIED | Animated CAD -> Slicer -> Print -> Finished Object SVG pipeline over `manufacturing-studio.webp` | None |
| DARK-03 | Supporting technical animations | VERIFIED | Tolerance scanner (`02`) and batch consistency telemetry (`03`) + Learning Support shield card | None |
| TECH-01 | Technology ecosystem | VERIFIED | Seamless dual-row marquees (`40s` and `52s`) with pause-on-hover | None |
| DEVICE-01 | Device geometry | VERIFIED | Large staggered 5-phone composition (`264x540`, `-13deg` to `+14deg`) | None |
| DEVICE-02 | Distinct device content | VERIFIED | 5 unique screens (`device-plan.webp`, `learning-cad.webp`, `device-prepare.webp`, `learning-print.webp`, `device-products.webp`) | None |
| DEVICE-03 | Scroll progression | VERIFIED | Continuous `animation-timeline: view()` + `--scroll-progress` fallback | None |
| CAR-01 | Portrait asset quality | VERIFIED | 4 newly generated distinct 3:4 portraits (`story-creators.webp`, `story-learners.webp`, `story-manufacturers.webp`, `story-designers.webp`) | None |
| CAR-02 | Carousel behaviour | VERIFIED | Tall staggered cards (440px / 500px active), prev/next controls, keyboard arrows, touch snap | None |
| FOOT-01 | CTA lighting and geometry | VERIFIED | Continuous dark `#060813 -> #000` with vertical blue light columns & radial glow | None |
| FOOT-02 | Footer structure | VERIFIED | 5-column footer grid, copyright row, and subtle `3D Printing Millionaire` wordmark | None |
| ASSET-01 | Outstanding image replacements | VERIFIED | 7 new images generated and converted to WebP; 0 broken images in production Chrome | None |
| BROWSER-01 | Native scroll timeline verification | VERIFIED | Chrome and WebKit reported `nativeTimeline: true` at 1619, 768, 390 | None |
| BROWSER-02 | Animation fallback verification | VERIFIED | Continuous `--scroll-progress` fallback implemented for non-supporting browsers | None |
| BROWSER-03 | Cross-browser testing | BLOCKED | Chrome and WebKit passed at 3 widths; Firefox failed to launch (`Could not find profile folder`) | Playwright Firefox Nightly profile issue on host |
| RESP-01 | Desktop visual verification | VERIFIED | Passed `verify.mjs` at 1920, 1619, 1440, 1280 with 0 overflow | None |
| RESP-02 | Tablet visual verification | VERIFIED | Passed `verify.mjs` at 1024, 768 with 0 overflow | None |
| RESP-03 | Mobile visual verification | VERIFIED | Passed `verify.mjs` at 430, 390, 375, 320 with 0 overflow and mobile menu verified | None |
| REG-01 | Workshop preservation | VERIFIED | Homepage CSS isolated in `src/components/homepage/homepage.css`; `/workshop` verified intact | None |
| PROD-01 | Production build | VERIFIED | `npm run typecheck`, `npm run lint`, and `npm run build` passed | None |
| PROD-02 | Applicable automated tests | VERIFIED | `npm run test:e2e` passed across all 10 viewports with 0 console errors | Firefox tracked in BROWSER-03 |
