import { expect, test } from "@playwright/test";
import { ProductListPage } from "./pages/product-list.page";

function areNamesAscending(names: string[]): boolean {
  return (
    names.length > 1 &&
    names.every(
      (name, index) =>
        index === 0 ||
        names[index - 1].localeCompare(name, undefined, {
          sensitivity: "base",
        }) <= 0,
    )
  );
}

test("SC-01 sorts displayed product names A-Z", async ({ page }) => {
  const productList = new ProductListPage(page);
  test.fail(
    true,
    "Known defect: selecting Name (A - Z) displays product names in descending order. Observed during exploration and reproduced by SC-01.",
  );
  await productList.open();
  await expect(productList.productNames.first()).toBeVisible();

  await productList.chooseSort("Name (A - Z)");

  // Poll until the page updates; include the names in failure output as evidence.
  await expect
    .poll(async () => {
      const names = await productList.getVisibleNames();
      const ascending =
        names.length > 1 &&
        names.every(
          (name, index) =>
            index === 0 ||
            names[index - 1].localeCompare(name, "en", {
              sensitivity: "base",
            }) <= 0,
        );

      return ascending ? "sorted" : `not sorted: ${names.join(" | ")}`;
    })
    .toBe("sorted");
});