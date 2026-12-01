import { test, expect } from '../../src/fixtures/fixtures';
import { env } from '../../src/config/env';

// On repart sans session pour tester le formulaire de login
test.use({ storageState: { cookies: [], origins: [] } });

test('Login invalide : message d’erreur affiché', async ({ loginPage }) => {
  await loginPage.open();
  await loginPage.login(env.uiUser, 'mauvais-mot-de-passe');
  await loginPage.expectError('Username and password do not match');
});

test('Login valide : accès à la page produits', async ({ loginPage, inventoryPage }) => {
  await loginPage.open();
  await loginPage.login(env.uiUser, env.uiPassword);
  await inventoryPage.expectLoaded();
  expect(await inventoryPage.itemsCount()).toBeGreaterThan(0);
});
