import { test as base, createBdd } from "playwright-bdd";

import { HomePage } from "../pages/HomePage.js";
import { ReservePage } from "../pages/ReservePage.js";
import { PurchasePage } from "../pages/PurchasePage.js";
import { ConfirmationPage } from "../pages/ConfirmationPage.js";

export const test = base.extend({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  reservePage: async ({ page }, use) => {
    await use(new ReservePage(page));
  },

  purchasePage: async ({ page }, use) => {
    await use(new PurchasePage(page));
  },

  confirmationPage: async ({ page }, use) => {
    await use(new ConfirmationPage(page));
  },
});

export const { Given, When, Then } = createBdd(test);