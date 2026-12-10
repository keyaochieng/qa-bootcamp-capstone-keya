import { expect, test } from "@playwright/test";

const apiUrl = "https://api-with-bugs.practicesoftwaretesting.com";

test("SC-02 API search finds a product from part of its name", async ({
  request,
}) => {
  const productsResponse = await request.get(`${apiUrl}/products`);
  expect(productsResponse.status()).toBe(200);

  const products = await productsResponse.json();
  expect(products.data.length).toBeGreaterThan(0);

  const product = products.data[0];
  const searchTerm = product.name.slice(1, 4);

  const searchResponse = await request.get(`${apiUrl}/products/search`, {
    params: { q: searchTerm },
  });
  expect(searchResponse.status()).toBe(200);

  const searchResults = await searchResponse.json();
  expect(searchResults.data.length).toBeGreaterThan(0);

  const foundProduct = searchResults.data.some(
    (result: { id: string }) => result.id === product.id,
  );
  expect(foundProduct).toBe(true);

  const namesMatch = searchResults.data.every(
    (result: { name: string }) =>
      result.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );
  expect(namesMatch).toBe(true);
});