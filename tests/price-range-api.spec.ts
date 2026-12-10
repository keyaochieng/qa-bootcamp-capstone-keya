import { expect, test } from "@playwright/test";

const API_URL = "https://api-with-bugs.practicesoftwaretesting.com";

test("products in a price range stay within the selected limits", async ({ request }) => {
  const response = await request.get(`${API_URL}/products`, {
    params: { between: "price,10,30" },
  });

  expect(response.status()).toBe(200);

  const result = await response.json();
  expect(Array.isArray(result.data)).toBe(true);
  expect(result.data.length).toBeGreaterThan(0);

  for (const product of result.data) {
    expect(product.price).toBeGreaterThanOrEqual(10);
    expect(product.price).toBeLessThanOrEqual(30);
  }
});

test("products in a price range can be sorted from low to high", async ({ request }) => {
  const response = await request.get(`${API_URL}/products`, {
    params: {
      between: "price,10,30",
      sort: "price,asc",
    },
  });

  expect(response.status()).toBe(200);

  const result = await response.json();
  expect(Array.isArray(result.data)).toBe(true);
  expect(result.data.length).toBeGreaterThan(0);

  for (let i = 1; i < result.data.length; i++) {
    expect(result.data[i].price).toBeGreaterThanOrEqual(result.data[i - 1].price);
  }
});