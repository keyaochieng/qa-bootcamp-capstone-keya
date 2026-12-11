# Toolshop Release 2.4 QA

This repository contains UI and API checks for the Toolshop product search, filter and sort release. The live site is being used as a stand-in for Release 2.4, so findings and the release recommendation depend on the live site matching that release.

## Run the tests

From the repository root, run these three commands:

```bash
npm ci
npx playwright install chromium
npm test
```

## What the suite covers

- `tests/sorting.spec.ts` checks all four name and price sort directions in the UI. The tests are marked as expected failures for the known reverse-order defect.
- `tests/search-api.spec.ts` checks a partial product-name search against the API using a product chosen from the current catalogue.
- `tests/price-range-api.spec.ts` checks API results within a $10–$30 price range and ascending price order within that range.
- `tests/smoke.spec.ts` checks that the Toolshop home page responds successfully.

## Known defects

- The four sort options currently display the opposite order from their labels. The corresponding checks are marked with `test.fail()` so Playwright records the known failures as expected. Remove those markers when the defect is fixed, then confirm the tests pass.
- The manual search investigation recorded products whose names did not match the query `tool`. The API search test covers one partial-name query and does not establish that all UI search behavior is correct.
- See [`docs/defects.md`](docs/defects.md) for reproduction steps and evidence.

## Coverage limits

The automated suite does not cover category filtering, the UI price-range filter, combined search and filters, multiple categories, pagination behavior, response-time measurement, mobile layouts, accessibility, or other browsers. The API price-range checks use the selected $10–$30 range; they do not verify the UI filter or every exact boundary case. See [`docs/test-plan.md`](docs/test-plan.md) for scenario execution status and coverage gaps.
