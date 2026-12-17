# Test Results — coral-bd (factory run #664, 2026-12-17)

## Unit tests — `node tests/run-tests.js`
30/30 passed. Covers: bilingual facts/genera/quiz completeness, 98-species fact, 12 first-record species, genus search + shape filters, identify, Bengali digits, bleaching-risk bands (low/watch/bleaching likely/severe) and input validation, sighting-log validation (future date, count bounds, bad date), strict JSON import, quiz scoring.

## Headless-Chromium smoke — `node tests/smoke.mjs`
30/30 passed (15 checks × 1280px and 390px, raw CDP, file://): title, 6 tabs, 6 fact cards, 98-species fact visible, no horizontal overflow, 8 genera, search narrows to 1, identify returns Acropora, bleaching lab returns DHW result, empty log entry rejected, valid log entry added, 24 quiz radio options, বাংলা toggle shows প্রবাল, 0 page errors, 0 http(s) network requests.
