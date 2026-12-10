import { expect, test, type Page } from "@playwright/test";
import { ProductListPage } from "./pages/product-list.page";

async function openProductList(page: Page): Promise<ProductListPage> {
  const productList = new ProductListPage(page);

  await productList.open();
  await expect(productList.productNames.first()).toBeVisible();

  return productList;
}

function namesAreInOrder(
  names: string[],
  direction: "ascending" | "descending",
): boolean {
  return (
    names.length > 1 &&
    names.every((name, index) => {
      if (index === 0) return true;

      const comparison = names[index - 1].localeCompare(name, "en", {
        sensitivity: "base",
      });

      return direction === "ascending"
        ? comparison <= 0
        : comparison >= 0;
    })
  );
}

function pricesAreInOrder(
  prices: number[],
  direction: "ascending" | "descending",
): boolean {
  return (
    prices.length > 1 &&
    prices.every((price, index) => {
      if (index === 0) return true;

      return direction === "ascending"
        ? prices[index - 1] <= price
        : prices[index - 1] >= price;
    })
  );
}

test.describe("SC-01 sort options", () => {
  test("SC-01a sorts product names A-Z", async ({ page }) => {
    test.fail(
      true,
      "Known defect: Name (A - Z) displays product names in descending order.",
    );

    const productList = await openProductList(page);
    await productList.chooseSort("Name (A - Z)");

    await expect
      .poll(async () => {
        const names = await productList.getVisibleNames();
        return namesAreInOrder(names, "ascending")
          ? "sorted"
          : `not sorted: ${names.join(" | ")}`;
      })
      .toBe("sorted");
  });

  test("SC-01b sorts product names Z-A", async ({ page }) => {
    test.fail(
      true,
      "Known defect: Name (Z - A) displays product names in ascending order.",
    );

    const productList = await openProductList(page);
    await productList.chooseSort("Name (Z - A)");

    await expect
      .poll(async () => {
        const names = await productList.getVisibleNames();
        return namesAreInOrder(names, "descending")
          ? "sorted"
          : `not sorted: ${names.join(" | ")}`;
      })
      .toBe("sorted");
  });

  test("SC-01c sorts prices low to high", async ({ page }) => {
    test.fail(
      true,
      "Known defect: Price (Low - High) displays prices in descending order.",
    );

    const productList = await openProductList(page);
    await productList.chooseSort("Price (Low - High)");

    await expect
      .poll(async () => {
        const prices = await productList.getVisiblePrices();
        return pricesAreInOrder(prices, "ascending")
          ? "sorted"
          : `not sorted: ${prices.join(" | ")}`;
      })
      .toBe("sorted");
  });

  test("SC-01d sorts prices high to low", async ({ page }) => {
    test.fail(
      true,
      "Known defect: Price (High - Low) displays prices in ascending order.",
    );

    const productList = await openProductList(page);
    await productList.chooseSort("Price (High - Low)");

    await expect
      .poll(async () => {
        const prices = await productList.getVisiblePrices();
        return pricesAreInOrder(prices, "descending")
          ? "sorted"
          : `not sorted: ${prices.join(" | ")}`;
      })
      .toBe("sorted");
  });
});