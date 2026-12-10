import type { Locator, Page } from "@playwright/test";

export class ProductListPage {
  readonly sortControl: Locator;
  readonly productNames: Locator;
  readonly productCards: Locator;

  constructor(private readonly page: Page) {
    // The live page has one sort dropdown, exposed as a combobox.
    this.sortControl = page.getByRole("combobox");

    // Each product card is a link whose visible content includes its price.
    this.productCards = page.getByRole("link").filter({
      hasText: /\$\d[\d,]*\.\d{2}/,
    });

    // Product titles are level-5 headings inside a product card.
    this.productNames = this.productCards.getByRole("heading", { level: 5 });
  }

  async open() {
    await this.page.goto("https://with-bugs.practicesoftwaretesting.com/#/");
  }

  async chooseSort(label: string) {
    await this.sortControl.selectOption({ label });
  }

  async getVisibleNames(): Promise<string[]> {
    return (await this.productNames.allTextContents()).map((name) =>
      name.trim(),
    );
  }

  async getVisiblePrices(): Promise<number[]> {
    const cards = await this.productCards.allTextContents();

    return cards.map((card) => {
      const match = card.match(/\$([\d,]+(?:\.\d{2})?)/);

      if (!match) {
        throw new Error(`Could not find a price in product card: ${card}`);
      }

      return Number(match[1].replaceAll(",", ""));
    });
  }
}