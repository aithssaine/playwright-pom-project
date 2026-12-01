import { test } from '../../src/fixtures/fixtures';

// Utilise la session (storageState) créée par le scénario setup : pas de re-login.
test('Ajouter un produit au panier', async ({ inventoryPage, cartPage }) => {
  await inventoryPage.open();
  await inventoryPage.addToCart('sauce-labs-backpack');
  await inventoryPage.expectCartCount(1);
  await inventoryPage.openCart();
  await cartPage.expectItemCount(1);
  await cartPage.expectItemVisible('Sauce Labs Backpack');
});
