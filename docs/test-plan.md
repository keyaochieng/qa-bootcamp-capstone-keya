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

I will check these assumptions against the Product Owner's answers. Until then, they are not confirmed requirements.

| Area | Unclear point | Assumption for testing |
| :--- | :--- | :--- |
| Search matching | The brief does not say whether search supports full or partial names. | Partial product-name matches should be returned. |
| Search case and spaces | The brief does not specify case sensitivity or how leading and trailing spaces are handled. | Search should ignore case and trim leading and trailing spaces. |
| Search scope | The API documentation describes searching product names. | Search should match product names, not descriptions or unrelated fields. |
| Blank and no-match searches | The brief does not describe the expected result state. | A blank search should reset or clearly explain the state; a search with no matches should show a clear zero-results message and a way to return to products. |
| Search term after submission | In my exploration, the input cleared after submitting a search, although the page still displayed the searched term. | The search term should remain visible so shoppers can understand and edit their search. |
| Multiple categories | The brief does not say whether multiple categories can be selected or how they combine. | Multiple selected categories should return products matching any selected category. |
| Combining criteria | The brief does not explain how search, category and price filters combine. | Different filter types should all apply; a product must match the search, selected category and price range. |
| Price boundaries | The brief does not say whether minimum and maximum prices are inclusive or how an invalid range behaves. | Minimum and maximum prices are inclusive. An invalid range should be handled clearly without crashing. |
| Sort directions and default | The brief says to sort by name and price but does not specify directions or the default order. | The UI labels define the direction: A–Z and low-to-high are ascending; Z–A and high-to-low are descending. |
| Pagination | The brief does not say whether sorting and filters persist across pages. | Active search, filters and sorting should remain in effect when changing pages, and sorting should continue across the result set. |
| “Quick” | The brief gives no response-time target. | I will record response times. The provisional targets of under 1 second for API responses and under 2 seconds for UI updates are working assumptions only, pending Product Owner agreement. |
| “Easy to understand” | The brief gives no specific usability criteria. | Result counts, empty states and active search/filter choices should make the current results understandable. |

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
| Search or filter results take too long to appear. | Medium | High | Slow results can frustrate shoppers and cause them to abandon product discovery. | Measure search, filter and sort response times against a target agreed with the Product Owner. |
| The submitted search term disappears from the input. | High | Medium | I observed the input clear after submission while the page still showed the search caption. Shoppers may find it harder to understand or edit their search. | Submit a query and check whether it remains visible, editable and clearable. |
| Blank searches or searches with no matches are unclear. | Medium | Medium | Shoppers may not know whether a search was applied or how to return to the full list. | Submit a blank query and a term with no matches; check the message and reset path. |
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
| SC-01 | Sort by name and price in each direction | Select A–Z, Z–A, Low–High and High–Low. Check adjacent names or prices in the displayed results. | Each option orders results in the direction shown by its label. | Brief + assumption based on labels; confirm with Product Owner | UI | Yes |
| SC-02 | Search by a dynamically chosen full and partial product name | Get a current product name from the API. Search for the full name and a distinctive part of it in the UI and API. | Results follow the agreed name-matching behavior and do not include unrelated product names. | Brief + API documentation + assumption | UI and API | Yes |
| SC-03 | Search with different case and surrounding spaces | Search for a current product name with different capitalization and with leading or trailing spaces. | Results follow the agreed case and whitespace behavior. | Assumption pending Product Owner answer | UI and API | Yes |
| SC-04 | Search for a term with no matches | Search for a distinctive term that is not present in the current product names. | The page clearly shows that there are no matching products and provides an understandable way to reset the search. | Brief + assumption | UI | Yes |
| SC-05 | Submit a blank search and clear a search | Submit an empty or whitespace-only search, then use the clear control after a search. | The page returns to or explains the unfiltered state; the effect of clearing is clear to the shopper. | Assumption pending Product Owner answer | UI | Yes |
| SC-06 | Filter by one category | Get a current category from `GET /categories`, select it in the UI and check the resulting products. | Every result belongs to the selected category. | Brief + API documentation | UI and API | Yes |
| SC-07 | Select multiple categories | Select two current categories and inspect the resulting products. | Results follow the Product Owner’s rule for multiple categories. | Product Owner answer; until then, assumption that a product may match either selected category | UI and API | Yes |
| SC-08 | Filter by a price range | Select a range and compare displayed prices with the selected limits. | Every result is within the selected minimum and maximum. | Brief + assumption | UI and API | Yes |
| SC-09 | Test price boundaries | Use current product prices to check values at, just inside and just outside the minimum and maximum. | Boundary products are included or excluded according to the agreed inclusive/exclusive rule. | Product Owner answer; until then, inclusive-boundary assumption | UI and API | Yes |
| SC-10 | Combine search, category and price range | Apply a search term, one category and a price range together. | Each returned product matches all active criteria. | Brief + assumption for how criteria combine | UI and API | Yes |
| SC-11 | Keep filters and sort while changing pages | Apply a filter and a sort, then move to the next available page. | Active criteria remain in effect and the sort order continues across pages. | API documentation + assumption | UI and API | Yes |
| SC-12 | Compare UI results with API results | Use the same search or filter criteria in the UI and API; compare product names and prices. | The UI and API show the same matching products and prices. Compare order when the same sort is applied. | Brief + API documentation | UI and API | Yes |
| SC-13 | Check response time for search, filtering and sorting | Measure the time from submitting a search or changing a filter/sort to updated results. | Response times meet the target agreed with the Product Owner. Until then, record measurements without treating provisional targets as confirmed release requirements. | Product Owner answer; provisional assumption | UI and API | No — record manually during exploration |
| SC-14 | Check result clarity and layout | Review result counts, no-match messages, search text, active filters and card alignment after several searches and filters. | Shoppers can understand the current results and identify how to change or clear their choices. | Brief + stated usability assumptions | UI | No — exploratory review |
| SC-15 | Observe unexpected API or console errors | Keep DevTools open while searching, filtering, sorting and changing pages. Record any failed requests or console errors. | No unexpected errors prevent shoppers from finding accurate results. | Brief + exploratory observation | UI and API | No — exploratory review |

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
- Response times meet the target agreed with the Product Owner.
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