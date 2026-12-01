import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { AuthApi } from '../api/AuthApi';
import { BookingApi } from '../api/BookingApi';
import { SharedState } from '../utils/sharedState';

type Fixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  authApi: AuthApi;
  bookingApi: BookingApi;
  /** Token produit par le scénario "setup", injecté dans tout test qui le demande */
  authToken: string;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  authApi: async ({ request }, use) => use(new AuthApi(request)),
  bookingApi: async ({ request }, use) => use(new BookingApi(request)),
  authToken: async ({}, use) => use(SharedState.get('authToken')),
});

export { expect } from '@playwright/test';
