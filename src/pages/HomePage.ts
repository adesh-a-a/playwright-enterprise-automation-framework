import { Page } from "@playwright/test";
import ContactPage from "./ContactPage";

export default class HomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateToContactTab(): Promise<ContactPage> {
    await this.page.click('text=Contacts');
    return new ContactPage(this.page);  // ✅ return instance
  }

  async expectServiceTitleToBeVisible() {
    await this.page.waitForSelector("text=Service");
  }
}
