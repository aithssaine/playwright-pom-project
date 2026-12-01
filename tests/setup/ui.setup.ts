import { test as setup } from '../../src/fixtures/fixtures';
import { env } from '../../src/config/env';

setup('Scénario 2 (UI) : se connecter et sauvegarder la session', async ({ page, loginPage, inventoryPage }) => {
  await loginPage.open();
  await loginPage.login(env.uiUser, env.uiPassword);
  await inventoryPage.expectLoaded();
  await page.context().storageState({ path: '.auth/user.json' });
});
