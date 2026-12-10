import type { Locator, Page } from "@playwright/test";

export class ProductListPage {
  readonly sortControl: Locator;
  readonly productCards: Locator;
  readonly productNames: Locator;

  constructor(private readonly page: Page) {
    this.sortControl = page.getByRole("combobox");

    this.productCards = page.getByRole("link").filter({
      hasText: /\$\d[\d,]*\.\d{2}/,
    });

    this.productNames = this.productCards.getByRole("heading", {
      level: 5,
    });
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
      const matches = [...card.matchAll(/\$([\d,]+\.\d{2})/g)];

      if (matches.length !== 1) {
        throw new Error(
          `Expected one price in product card, found ${matches.length}: ${card}`,
        );
      }

      return Number(matches[0][1].replaceAll(",", ""));
    });
  }
}