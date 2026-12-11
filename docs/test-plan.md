
# Test Plan: Toolshop Product Search, Filter, and Sort

## 1. Scope

I will test whether shoppers can find products using these features:

- Search for products by name.
- Filter products by category and price range.
- Sort products by name and price.
- Understand the results, including when there are no matches.

I will test the UI and compare its results with the API where possible. I will also check whether search, filters, sorting and pagination continue to work when used together.

## 2. Exclusions

- **Cart, checkout, login, registration, accounts, admin and static pages:** These are outside the release requirements.
- **Brand and eco-friendly filters:** These appear in the current UI but are not in the brief.
- **Source-code and unit testing:** I do not have access to the product source code and cannot change the product.
- **Load, stress and penetration testing:** I am testing the shared live site, not an isolated environment.
- **Cross-browser and mobile testing:** I will focus on one desktop browser because of the three-day time limit. This is a coverage limitation.

## 3. Assumptions

Expectations come from the product owner's answers where available. Undecided items are labeled as assumptions.

| Area | Current expectation or assumption | Source/status |
|---|---|---|
| Search matching | Search is case-insensitive, ignores leading and trailing spaces, and matches a partial term anywhere in the product name. | Product owner's answer |
| Search scope | Search is for product names. I will check whether results match names; I won't assume that descriptions or metadata are searched. | Product owner's answer and brief |
| Blank search | An empty search shows the full catalogue. | Product owner's answer |
| No matches | The page shows a clear message, never a blank page. | Product owner's answer |
| Search input after submission | The owner has not decided whether the submitted term should stay visible. Record what happens; neither behavior is a confirmed requirement. | Open question |
| Special characters | Special characters are treated as plain text and must not break the page. | Product owner's answer |
| Combining filters | Search, category and price filters all apply together. | Product owner's answer |
| Multiple categories | How two selected categories combine is unspecified. Working assumption: a product matching either selected category can appear. Labeled as an assumption. | Assumption; not decided |
| Price range | Both endpoints of the selected range are included. | Product owner's answer |
| Sorting across pages | Sorting applies to all matching results, not only the visible page. | Product owner's answer |
| Sort direction and default | The brief requires sorting by name and price but doesn't specify the default order. Use the visible option labels to check direction; record the default behavior. Direction is an assumption based on labels; the default is unresolved. | Direction assumed from labels; default unanswered |
| Tied values | Tied-price ordering is undecided. Either order is acceptable as long as all matching products appear. Equal-name ordering is also unspecified. | Assumption; not decided |
| Response time | Results should appear in about 2 seconds under normal conditions. The earlier under-1-second API target is not a requirement. | Product owner's answer |
| "Easy to understand" details | A no-results message is required. Result counts, active filters and selected-sort display are unspecified. | Partly answered; remaining details are open questions |
| Maximum search length | No maximum length is decided. Try a long search term and record what happens. | Assumption; not decided |
| Mobile and accessibility | Not decided for this release. Mobile and accessibility stay outside this release's scope and are recorded as a coverage limitation. | Product owner's answer |

## 4. Risks

Risks are ordered highest first. Some items are risks to investigate, not confirmed defects.

| Risk | Likelihood | Impact | Why | A test idea |
| :--- | :--- | :--- | :--- | :--- |
| A sort option orders products opposite to its label. | High | High | Exploration showed A–Z and low-to-high producing descending results. Shoppers could compare products incorrectly or struggle to find what they want. | Select each name and price sort option and verify the displayed names or prices follow the label. |
| Search returns products that do not match the product name, or omits relevant matches. | Medium | High | A search for "tool" returned results without "tool" in their names or descriptions. This needs a repeatable comparison with the API and current results. | Search a dynamically selected product name and partial term; check that returned names match expected search behavior. |
| Category or price filters return inaccurate results. | Medium | High | A shopper could see items outside their chosen category or budget, or miss valid products. | Test category-only and price-only filters, then compare every result with its category and price. |
| Combining search and filters, or changing pages, drops active criteria. | Medium | High | Shoppers may see results that no longer match their choices or miss products on later pages. | Combine search, category, price and sorting; move to another page and verify the criteria and ordering remain active. |
| Price boundaries are included or excluded incorrectly. | Medium | High | Products at the shopper's minimum or maximum price may be hidden or shown incorrectly. | Use dynamically obtained prices to test products at, just inside and just outside the selected limits. |
| The UI shows results that disagree with the API for the same criteria. | Medium | High | Differences in product names or prices could make the UI misleading. A difference in order alone may be expected if no sort is selected. | Compare product names and prices for the same search/filter request in the UI and API; compare order only when the same sort is selected. |
| Search or filter results take longer than about 2 seconds under normal conditions. | Medium | High | Slow results can frustrate shoppers and cause them to abandon product discovery. | Test against the product owner's approximate 2-second target; document the conditions used for the measurement. |
| The submitted search term disappears from the input. | High | Medium | The input cleared after submission while the page still showed the search caption. Shoppers may find it harder to understand or edit their search. | Submit a query and check whether it remains visible, editable and clearable. |
| A blank search should show the full catalogue, and a search with no matches should show a clear message. | Medium | Medium | Check both behaviors against the product owner's answers. | Submit a blank query and a term with no matches; check the message and reset path. |
| Product card layout shifts after searches or filter changes. | Medium | Medium | Alignment changed after a blank search. Inconsistent layout may make results harder to scan. | Repeat searches and filter changes; check card alignment and whether result content remains readable. |
| Search and sort controls contain confusing or misspelled labels. | High | Low | The UI shows "Serch" and "Sorth." These may reduce confidence and make controls less clear. | Review the visible labels and check whether the intended action is still understandable. |

### Observations to verify before reporting as defects

- The **A–Z** and **Low–High** sort options appear to produce descending results.
- The search input cleared after submission while a search caption remained visible.
- Search button and sort heading read "Serch" and "Sorth."
- A Pliers category result included Bolt Cutters. Compare the product's category in the API before calling this a defect.
- Adjusting the minimum price slider still showed products below the displayed minimum. Repeat from a clean page with only the price filter active.
- During one search, the result count appeared inconsistent before settling. Check whether it stabilizes correctly after results load.

## 5. Scenarios

| ID | Scenario | Steps | Expected result | Source of expected result | UI or API | Execution status and evidence |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| SC-01 | Sort by name and price in each direction | Select A–Z, Z–A, Low–High and High–Low. Check adjacent names or prices in the displayed results. | Each sort option orders results in the direction shown by its label. Record the default order and tied-value behavior; both are unspecified. | Brief; direction assumption based on labels; default and ties unresolved | UI | **Automated:** `tests/sorting.spec.ts` covers all four directions. The four tests are expected failures for the reverse-order defect; see `docs/defects.md`. |
| SC-02 | Search by a dynamically chosen full and partial product name | Get a current product name from the API. Search for the full name and a distinctive part of it in the UI and API. | Search is case-insensitive and returns products whose **names** contain the full or partial search term. | Product owner's answer | UI and API | **Partially automated:** `tests/search-api.spec.ts` checks one dynamic partial-name API query. Full-name search and UI search are not automated. |
| SC-03 | Search with different case and surrounding spaces | Search for a current product name with different capitalization and with leading or trailing spaces. | Different capitalization and leading or trailing spaces do not prevent matching. | Product owner's answer | UI and API | **Partially manual:** case variation was explored by hand. Leading/trailing-space behavior has not been recorded as tested. |
| SC-04 | Search for a term with no matches | Search for a distinctive term that is not present in the current product names. | A term with no matching products produces a clear no-results message, not a blank page. | Product owner's answer | UI | **Manual:** searched for `chair` and observed a zero-results message. |
| SC-05 | Submit a blank search and clear a search | Submit an empty or whitespace-only search, then use the clear control after a search. | A blank search shows the full catalogue. The effect of a separate clear control is not specified. | Product owner's answer for blank search; clear-control behavior unresolved | UI | **Partially manual:** blank search was explored. Separate clear-control behavior was not recorded. |
| SC-06 | Filter by one category | Get a current category from `GET /categories`, select it in the UI and check the resulting products. | Results belong to the selected category. | Brief and API documentation | UI and API | **Manual:** selected the Hammer category and inspected the displayed products. No automated category test is present. |
| SC-07 | Select multiple categories | Select two current categories and inspect the resulting products. | Results follow the stated assumption that a product matching either selected category may appear. Record that this behavior is not confirmed. | Assumption; not decided | UI and API | **Skipped:** no multiple-category test is present in the suite or evidence. |
| SC-08 | Filter by a price range | Select a range and compare displayed prices with the selected limits. | Results fall within the selected price range, including both endpoints. | Brief and product owner's answer | UI and API | **Partially automated:** `tests/price-range-api.spec.ts` checks API results within $10–$30. The UI price filter is not automated. |
| SC-09 | Test price boundaries | Use current product prices to check values at, just inside and just outside the minimum and maximum. | Products priced exactly at the minimum or maximum are included; products outside the range are excluded. | Product owner's answer | UI and API | **Partially automated:** the API test asserts returned prices are within $10–$30, but does not prove products exactly at each endpoint are included. |
| SC-10 | Combine search, category and price range | Apply a search term, one category and a price range together. | Every result matches the search, selected category and price range together. | Product owner's answer | UI and API | **Skipped:** no combined-criteria test is present in the suite or evidence. |
| SC-11 | Keep filters and sort while changing pages | Apply a filter and a sort, then move to the next available page. | Sorting covers all matching results, including results on other pages. Whether other filters persist after changing pages is not explicitly answered. | Product owner's answer for sorting; assumption/API documentation for filter persistence | UI and API | **Skipped:** pagination with active filters and sort is not covered by the suite or recorded evidence. |
| SC-12 | Compare UI results with API results | Use the same search or filter criteria in the UI and API; compare product names and prices. | The UI and API show the same matching products and prices for the same criteria. Compare order when the same sort is selected. | Brief and API documentation | UI and API | **Manual:** compared the UI and API results for a hammer search. This is one comparison only. |
| SC-13 | Check response time for search, filtering and sorting | Measure the time from submitting a search or changing a filter/sort to updated results. | Results appear in about 2 seconds under normal conditions. Record the conditions and observed time. | Product owner's answer | UI and API | **Skipped:** no timed measurement with stated conditions is recorded. |
| SC-14 | Check result clarity and layout | Review result counts, no-match messages, search text, active filters and card alignment after several searches and filters. | No-results state has a clear message. Record whether counts, active filters and sort selection are understandable; those details are unconfirmed. | Product owner's answer for no-results message; assumptions for other details | UI | **Partially manual:** observed that the search input cleared after submitting and that card alignment changed after a blank search. Other clarity details were not checked. |
| SC-15 | Observe unexpected API or console errors | Keep DevTools open while searching, filtering, sorting and changing pages. Record any failed requests or console errors. | Special characters are handled as plain text without breaking the page; record unexpected console errors or failed requests. | Product owner's answer and exploratory observation | UI and API | **Skipped:** special-character behavior and browser console/network errors are not recorded as checked. |

### API endpoints and parameters found

- `GET /products/search`
  - `q`: search term
  - `page`: page number
- `GET /products`
  - `by_category`: category filter
  - `between=price,min,max`: price range
  - `sort=name,asc|desc` or `sort=price,asc|desc`: sort field and direction
  - `page`: page number
- `GET /categories`
  - Used to retrieve current category names and IDs.

Category IDs and product data are fetched dynamically. No product IDs or catalogue counts are hard-coded.

## 6. Test data and environment

### Environment

- **System under test:** Live Toolshop website at `https://with-bugs.practicesoftwaretesting.com/` and its API.
- **Tools:** One desktop browser, Chrome DevTools for network and console observations, and TypeScript with Playwright for UI and API automation.

### Test data

- Fetch current products and categories at runtime using the API.
- Use current product names and prices for search, sort and price-range tests.
- Use current category names and IDs from `GET /categories`.
- Use a distinctive search term with no matches for negative search testing.
- Use blank input, whitespace, different capitalization and special characters to explore search handling.
- Do not hard-code product counts or product IDs because the catalogue changes.

## 7. Release criteria

### Ship

Recommend **Ship** if:

- Search, category filtering, price filtering and sorting meet the product owner's expectations.
- The UI returns accurate products and prices for the selected criteria.
- No unresolved high-impact defect prevents shoppers from finding or comparing products.
- Search, filtering and sorting results appear in about 2 seconds under normal conditions. Record the conditions and timings because "normal conditions" isn't defined further.
- The automated checks pass reliably using dynamic product and category data.

### Hold

Recommend **Hold** if:

- Search regularly returns unrelated products or misses valid matches.
- Sort labels produce the opposite order from the selected direction.
- Category or price filters return inaccurate products, including out-of-range prices.
- Combining criteria or changing pages drops filters or hides matching products.
- Severe errors or latency prevent shoppers from reliably finding products.

### Ship with known risks

Recommend **Ship with known risks** if:

- The core search, filtering and sorting journeys are accurate and usable.
- Only lower-impact issues remain, such as minor label or layout problems.
- Each remaining issue has evidence, a clear shopper impact and any available workaround.
- The product owner accepts the remaining risks before release.