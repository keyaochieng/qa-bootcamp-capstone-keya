# Defect reports — Toolshop Release 2.4

## Defect: Search returns products whose names do not match the query

- **Where:** Toolshop product search
- **Environment:** Chrome on macOS; 10 December 2026; https://with-bugs.practicesoftwaretesting.com/#/
- **Steps to repeat:**
  1. Enter `tool` in the search field.
  2. Submit the search.
  3. Check the names of the returned products.
- **Expected:** Results should match the query in product names. The product owner confirmed that search should check product names only.
- **Actual:** Products appeared even though their names—and, on inspection, their descriptions—did not contain `tool`.
- **Evidence:** Screenshots show the results for `tool` and the check of product descriptions.
  ![Search results for tool](<evidence/Search for tool.png>)
  ![Checking product descriptions for tool](<evidence/Searchign for tool in the description.png>)
- **Severity:** Medium — irrelevant results can make it harder for shoppers to find the product they want.

## Defect: Sort options display results in the opposite order

- **Where:** Toolshop product list sort control
- **Environment:** Chromium with Playwright; 10 December 2026; https://with-bugs.practicesoftwaretesting.com/#/
- **Steps to repeat:**
  1. Open the product list.
  2. Select each sort option: Name (A–Z), Name (Z–A), Price (Low–High), and Price (High–Low).
  3. Check the displayed product names or prices.
- **Expected:** Results should follow the direction named by the selected sort option. The brief requires sorting by name and price; the control labels specify the selected direction.
- **Actual:** All four options displayed the reverse order: A–Z displayed names Z–A, Z–A displayed names A–Z, Low–High displayed prices high to low, and High–Low displayed prices low to high.
- **Evidence:** Screenshots of the Playwright run for SC-01a through SC-01d.
  ![Sorting test run, screenshot 1](<evidence/Playwright run for SC-01a through SC-01d 1.png>)
  ![Sorting test run, screenshot 2](<evidence/Playwright run for SC-01a through SC-01d 2.png>)
- **Severity:** Medium — shoppers can work around this by choosing the opposite option, but the labels mislead them about the order they selected.