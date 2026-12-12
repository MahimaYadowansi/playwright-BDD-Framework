import { Page } from "playwright";

export class GooglePage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto("https://www.google.com");
  }

  async searchFor(term: string) {
    await this.page.fill('textarea[name="q"]', term);
    await Promise.all([
      this.page.waitForURL(/\/search\?/),
      this.page.keyboard.press("Enter"),
    ]);
    await this.page.waitForLoadState("domcontentloaded");
  }

  async getTitle() {
    return this.page.title();
  }
}
