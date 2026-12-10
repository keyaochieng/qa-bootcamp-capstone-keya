---

# Test Plan: Toolshop Release 2.4 — Product Search, Filter, and Sort

## 1. Scope

I will test whether shoppers can find products using the features in the Release 2.4 brief:

- Search for products by name.
- Filter products by category and price range.
- Sort products by name and price.
- Understand the results, including when there are no matches.

I will test the UI and compare its results with the API where possible. I will also check whether search, filters, sorting and pagination continue to work when used together.

## 2. Exclusions

- **Cart, checkout, login, registration, accounts, admin and static pages:** These are outside the Release 2.4 requirements.
- **Brand and eco-friendly filters:** These appear in the current UI but are not in the brief.
- **Source-code and unit testing:** I do not have access to the product source code and cannot change the product.
- **Load, stress and penetration testing:** I am testing the shared live site, not an isolated environment.
- **Cross-browser and mobile testing:** I will focus on one desktop browser because of the three-day time limit. I will note this as a coverage limitation.

## 3. Assumptions

The product owner answered several questions from my original plan. I’ve changed those expectations to use the owner’s answers as their source. I’ve kept assumptions where the behavior is still undecided or wasn’t covered by the answers.

| Area | Current expectation or assumption | Source/status |
|---|---|---|
| Search matching | Search is case-insensitive, ignores leading and trailing spaces, and matches a partial term anywhere in the product name. | Product owner’s answers |
| Search scope | Search is for product names. I will check whether results match names; I won’t assume that descriptions or metadata are searched. | Product owner’s answer and brief |
| Blank search | An empty search shows the full catalogue. | Product owner’s answer |
| No matches | The page shows a clear message and never a blank page. | Product owner’s answer |
| Search input after submission | The owner did not say whether the submitted term should stay visible. I will record what happens without treating either behavior as a confirmed requirement. | Unanswered question |
| Special characters | Special characters are treated as plain text and must not break the page. | Product owner’s answer |
| Combining filters | Search, category and price filters all apply together. | Product owner’s answer |
| Multiple categories | The answer did not specify how two selected categories combine. My working assumption is that a product matching either selected category can appear; I will label this as an assumption. | Assumption; not decided |
| Price range | Both endpoints of the selected range are included. | Product owner’s answer |
| Sorting across pages | Sorting applies to all matching results, not only the visible page. | Product owner’s answer |
| Sort direction and default | The brief requires sorting by name and price but does not specify the default order. I will use the visible option labels to check direction and record the default behavior without treating it as confirmed. | Direction is an assumption based on labels; default is unanswered |
| Tied values | The owner has not decided how products with the same price should be ordered. I assume either order is acceptable as long as all matching products appear. Equal-name ordering is also unspecified. | Assumption; not decided |
| Response time | Results should appear in about 2 seconds under normal conditions. I will not use my previous separate under-1-second API target as a requirement. | Product owner’s answer |
| “Easy to understand” details | A no-results message is required. Whether the page must show result counts, active filters or the selected sort remains unspecified. | Partly answered; keep the remaining details as assumptions/open questions |
| Maximum search length | No maximum length was decided. I will try a long search term and record what happens, without treating a particular maximum as a requirement. | Assumption; not decided |
| Mobile and accessibility | These are not decided for this release. I’ll keep mobile and accessibility outside this release’s test scope and record that as a coverage limitation. | Product owner’s answer |

## 4. Risks

Ratings use the likelihood and impact scale provided in the task. The table is ordered with the highest risks first. Some items are risks to investigate, not confirmed defects.

| Risk | Likelihood | Impact | Why | A test idea |
| :--- | :--- | :--- | :--- | :--- |
| A sort option orders products opposite to its label. | High | High | In my exploration, A–Z and low-to-high appeared to show descending results. Shoppers could compare products incorrectly or struggle to find what they want. | Select each name and price sort option and verify the displayed names or prices follow the label. |
| Search returns products that do not match the product name, or omits relevant matches. | Medium | High | I previously searched for “tool” and saw results that did not contain “tool” in their names or descriptions. This needs a repeatable comparison with the API documentation and current results. | Search a dynamically selected product name and partial term; check that returned names match the expected search behavior. |
| Category or price filters return inaccurate results. | Medium | High | A shopper could see items outside their chosen category or budget, or miss valid products. | Test category-only and price-only filters, then compare every result with its category and price. |
| Combining search and filters, or changing pages, drops active criteria. | Medium | High | Shoppers may see results that no longer match their choices or miss products on later pages. | Combine search, category, price and sorting; move to another page and verify the criteria and ordering remain active. |
| Price boundaries are included or excluded incorrectly. | Medium | High | Products at the shopper’s minimum or maximum price may be hidden or shown incorrectly. | Use dynamically obtained prices to test products at, just inside and just outside the selected limits. |
| The UI shows results that disagree with the API for the same criteria. | Medium | High | Differences in product names or prices could make the UI misleading. A difference in order alone may be expected if no sort is selected. | Compare product names and prices for the same search/filter request in the UI and API; compare order only when the same sort is selected. |
| Search or filter results take longer than about 2 seconds under normal conditions. | Medium | High | Slow results can frustrate shoppers and cause them to abandon product discovery. | Test against the product owner’s approximate 2-second target; document the conditions used for the measurement. |
| The submitted search term disappears from the input. | High | Medium | I observed the input clear after submission while the page still showed the search caption. Shoppers may find it harder to understand or edit their search. | Submit a query and check whether it remains visible, editable and clearable. |
| A blank search should show the full catalogue, and a search with no matches should show a clear message. | Medium | Medium | Check both behaviors against the product owner’s answers. | Submit a blank query and a term with no matches; check the message and reset path. |
| Product card layout shifts after searches or filter changes. | Medium | Medium | I observed alignment changes after a blank search. Inconsistent layout may make results harder to scan. | Repeat searches and filter changes; check card alignment and whether the result content remains readable. |
| Search and sort controls contain confusing or misspelled labels. | High | Low | I observed “Serch” and “Sorth” in the UI. These may reduce confidence and make controls less clear. | Review the visible labels and check whether the intended action is still understandable. |

### Observations to verify before reporting as defects

- The **A–Z** and **Low–High** sort options appeared to produce descending results in my exploration.
- The search input cleared after submission while a search caption remained visible.
- The search button and sort heading appeared as “Serch” and “Sorth.”
- A Pliers category result included Bolt Cutters. I need to compare the product’s category in the API before calling this a defect.
- When I adjusted the minimum price slider, products below the displayed minimum still appeared. I need to repeat this from a clean page with only the price filter active.
- During one search, the result count appeared inconsistent before settling. I need to check whether it stabilizes correctly after results load.

## 5. Scenarios

| ID | Scenario | Steps | Expected result | Source of expected result | UI or API | Automate? |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| SC-01 | Sort by name and price in each direction | Select A–Z, Z–A, Low–High and High–Low. Check adjacent names or prices in the displayed results. | Each sort option orders results in the direction shown by its label. Record the default order and tied-value behavior; they are not specified. | Brief; direction assumption based on labels; default and ties unresolved | UI | Yes |
| SC-02 | Search by a dynamically chosen full and partial product name | Get a current product name from the API. Search for the full name and a distinctive part of it in the UI and API. | Search is case-insensitive and returns products whose **names** contain the full or partial search term. | Product owner’s answers | UI and API | Yes |
| SC-03 | Search with different case and surrounding spaces | Search for a current product name with different capitalization and with leading or trailing spaces. | Different capitalization and leading or trailing spaces do not prevent matching. | Product owner’s answer | UI and API | Yes |
| SC-04 | Search for a term with no matches | Search for a distinctive term that is not present in the current product names. | A term with no matching products produces a clear no-results message, not a blank page. | Product owner’s answer | UI | Yes |
| SC-05 | Submit a blank search and clear a search | Submit an empty or whitespace-only search, then use the clear control after a search. | A blank search shows the full catalogue. The effect of a separate clear control is not specified. | Product owner’s answer for blank search; clear-control behavior unresolved | UI | Yes |
| SC-06 | Filter by one category | Get a current category from `GET /categories`, select it in the UI and check the resulting products. | Results belong to the selected category. | Brief and API documentation | UI and API | Yes |
| SC-07 | Select multiple categories | Select two current categories and inspect the resulting products. | Results follow the stated assumption that a product matching either selected category may appear. Record that this behavior is not confirmed. | Assumption; not decided | UI and API | Yes |
| SC-08 | Filter by a price range | Select a range and compare displayed prices with the selected limits. | Results fall within the selected price range, including both endpoints. | Brief and product owner’s answer | UI and API | Yes |
| SC-09 | Test price boundaries | Use current product prices to check values at, just inside and just outside the minimum and maximum. | Products priced exactly at the minimum or maximum are included; products outside the range are excluded. | Product owner’s answer | UI and API | Yes |
| SC-10 | Combine search, category and price range | Apply a search term, one category and a price range together. | Every result matches the search, selected category and price range together. | Product owner’s answer | UI and API | Yes |
| SC-11 | Keep filters and sort while changing pages | Apply a filter and a sort, then move to the next available page. | Sorting covers all matching results, including results on other pages. Whether other filters persist after changing pages is not explicitly answered. | Product owner’s answer for sorting; assumption/API documentation for filter persistence | UI and API | Yes |
| SC-12 | Compare UI results with API results | Use the same search or filter criteria in the UI and API; compare product names and prices. | The UI and API show the same matching products and prices for the same criteria. Compare order when the same sort is selected. | Brief and API documentation | UI and API | Yes |
| SC-13 | Check response time for search, filtering and sorting | Measure the time from submitting a search or changing a filter/sort to updated results. | Results appear in about 2 seconds under normal conditions. Record the conditions and observed time. | Product owner’s answer | UI and API | No — record manually during exploration |
| SC-14 | Check result clarity and layout | Review result counts, no-match messages, search text, active filters and card alignment after several searches and filters. | No-results state has a clear message. Record whether counts, active filters and sort selection are understandable, but treat those details as unconfirmed. | Product owner’s answer for no-results message; assumptions for other details | UI | No — exploratory review |
| SC-15 | Observe unexpected API or console errors | Keep DevTools open while searching, filtering, sorting and changing pages. Record any failed requests or console errors. | Special characters are handled as plain text without breaking the page; record unexpected console errors or failed requests. | Product owner’s answer and exploratory observation | UI and API | No — exploratory review |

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

I will fetch category IDs and product data dynamically. I will not hard-code product IDs or catalogue counts.

## 6. Test data and environment

### Environment

- **System under test:** Live Toolshop website at `https://with-bugs.practicesoftwaretesting.com/` and its API.
- **Release-candidate constraint:** No isolated Release 2.4 build is available. The live site stands in for the release, so my recommendation depends on the live site matching Release 2.4.
- **Tools:** One desktop browser, Chrome DevTools for network and console observations, and TypeScript with Playwright for UI and API automation.

### Test data

- Fetch current products and categories at runtime using the API.
- Use current product names and prices for search, sort and price-range tests.
- Use current category names and IDs from `GET /categories`.
- Use a distinctive search term with no matches for negative search testing.
- Use blank input, whitespace, different capitalization and special characters to explore search handling.
- Do not hard-code product counts or product IDs because the catalogue changes.

## 7. Release criteria

Any Friday recommendation will state that it assumes the live Toolshop site represents Release 2.4. If that cannot be confirmed, I will make the recommendation conditional.

### Ship

Recommend **Ship** if:

- Search, category filtering, price filtering and sorting meet the Product Owner’s clarified expectations.
- The UI returns accurate products and prices for the selected criteria.
- No unresolved high-impact defect prevents shoppers from finding or comparing products.
- Search, filtering and sorting results appear in about 2 seconds under normal conditions. I will record the conditions and timings because “normal conditions” is not further defined.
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
- The Product Owner accepts the remaining risks before release.


What changed: search, blank/no-match behavior, filter combination, inclusive price limits, sorting across pages and the response-time target now use the owner’s answers. The remaining unresolved points stay labeled as assumptions or open questions.