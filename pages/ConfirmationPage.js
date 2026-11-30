import { expect } from "@playwright/test";

export class ConfirmationPage {
  constructor(page) {
    this.page = page;
    this.confirmationMessage = page.locator("h1");
  }

  async getConfirmationMessage() {
    await expect(this.confirmationMessage).toHaveText(
      "Thank you for your purchase today!"
    );
  }
}
