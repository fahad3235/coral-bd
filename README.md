# Coral BD 🪸 প্রবাল

Offline bilingual (EN/বাংলা) field guide to the corals of Saint Martin's Island, Bangladesh — factory run #664 (2026-12-17, 15:00 slot).

**Live site:** https://fahad3235.github.io/coral-bd/

## Problem
Saint Martin's Island is Bangladesh's only coral island, yet visitors often stand on, touch, or collect coral without knowing it is a living animal. This guide teaches what coral is, which genera live there, how bleaching works, and look-don't-touch behaviour — fully offline, in English and Bangla.

## Features
- **Guide** — 6 source-labelled fact cards (98 hard-coral species in 18 families / 37 genera; sandstone base, no classic reef; polyps; zooxanthellae; bleaching)
- **Genera** — 8 genera (Acropora, Favites, Goniopora, Montipora, Turbinaria, Porites, Pavona, Psammocora) with EN/বাংলা search + colony-shape filter, plus the 12 species first recorded in Bangladeshi waters in the 2017–18 survey
- **Identify** — pick a colony shape, get possible genera (labelled possibilities, never a certain ID)
- **Bleaching Lab** — temperature anomaly × weeks → approximate degree-heating-weeks with low / watch / bleaching-likely / severe bands, validated inputs
- **Sighting Log** — place/date/count/note with validation (future dates rejected), localStorage, JSON export, strict import, erase-all; general area only
- **Quiz** — 8 bilingual questions with explanations and a persisted best score
- EN/বাংলা toggle persisted, Bengali digits in Bangla mode, zero network requests, responsive at 390px

## Stack
Vanilla HTML/CSS/JS, no dependencies, no build step. `js/core.js` holds pure logic + data (also loadable in Node for tests); `js/app.js` renders.

## Prerequisites
Any modern browser. Node.js only if you want to run the tests.

## Install / Dev
Open `index.html` directly, or serve the folder:

```sh
python3 -m http.server
```

## Environment
No environment variables, no secrets, no API keys.

## Testing
```sh
node tests/run-tests.js   # 30/30 unit tests passed (2026-12-17)
node tests/smoke.mjs      # 30/30 headless-Chromium smoke checks, 1280px + 390px, 0 errors, 0 network
```
See `TEST_RESULTS.md` for the recorded run.

## Deployment
GitHub Pages (main branch, root) — static text files only.

## Limitations
Educational only. Genus shapes overlap in the field and species-level coral ID usually needs expert examination of corallite structure; the Identify tab gives possibilities, not determinations. The Bleaching Lab is a simplified approximation (anomaly × weeks); NOAA's real degree-heating-weeks uses daily HotSpots ≥1 °C accumulated over 12 weeks. Species counts follow Habib & Islam (2021) and may grow with further surveys. Saint Martin's Island is an Ecologically Critical Area — do not touch, stand on, or collect coral.

## Sources
- Habib KA & Islam MJ (2021), "New distributional record of twelve scleractinian corals from Saint Martin's Island, Bangladesh", *Bangladesh Journal of Zoology* 49(1): 03–18
- Marine Biodiversity Portal of Bangladesh — Coral Reefs page (only island with flourishing scleractinian communities; sandstone base; no true reef)
- NOAA Coral Reef Watch / WWF summaries — bleaching thresholds, zooxanthellae energy share, reef area vs species share

## Status
Built and tested 2026-12-17 (factory run #664). No prices, phone numbers, or exact locations anywhere in the app.
