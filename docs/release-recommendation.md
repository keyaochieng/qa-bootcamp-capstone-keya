# Release recommendation — Toolshop Search, Filter and Sort

## Recommendation: Hold

The release should not ship in its current state. The sort behaviour and search accuracy problems are confirmed by testing and directly affect shoppers.

## Evidence

- All four sort directions recorded in SC-01 produce the reverse of the selected label: A–Z displays descending names, Z–A displays ascending names, Low–High displays descending prices, and High–Low displays ascending prices. The automated tests in `tests/sorting.spec.ts` are marked as expected failures for this defect. Reproduction details and screenshots are in `docs/defects.md`.
- The manual search investigation found products whose names did not match the query `tool`. The search defect and its screenshots are in `docs/defects.md`. The API test in `tests/search-api.spec.ts` covers one dynamic partial-name query; it does not prove the UI search is accurate for every query.
- The API checks in `tests/price-range-api.spec.ts` verify returned prices stay within $10–$30 and that those results are in ascending price order. They do not verify the UI price filter, category filtering, or combinations of search, category and price.

## Release criteria status

- **Not met:** the name and price sort options do not match their displayed directions.
- **Not met:** the search investigation found results whose product names did not match the submitted term.
- **Partially met:** API price-range behaviour is checked for one range, but the UI filter and exact endpoint inclusion are not fully covered.
- **Not established:** category filtering, combined criteria, pagination behaviour and the roughly two-second response target have not been verified sufficiently.

## Biggest remaining risk

Shoppers may be misled by the sort labels and may receive products that do not match their search. The incomplete UI coverage also leaves uncertainty about category and combined-filter accuracy.

## What would change this recommendation

Reconsider Hold after the team fixes the reversed sort behaviour and confirms search returns only appropriate product names. Then rerun the affected automated checks, verify category and price filtering in the UI, test combined criteria and pagination, and record a response-time measurement under stated conditions.

## Coverage limitation

The suite and manual checks used the live Toolshop site because no isolated release candidate was provided. Treat this recommendation as covering the behaviour observed on that site only.