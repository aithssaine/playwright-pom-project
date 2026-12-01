import { test, expect } from '../../src/fixtures/fixtures';
import { GoogleHomePage } from '../../src/pages/GoogleHomePage';

test('Google home page displays its main controls', async ({ page }) => {
  const googleHomePage = new GoogleHomePage(page);

  await googleHomePage.open();

  await expect(page).toHaveTitle('Google');
  await expect(googleHomePage.logo).toBeVisible();
  await expect(googleHomePage.searchInput).toBeVisible();
  await expect(googleHomePage.searchButton).toBeVisible();
  await expect(googleHomePage.luckySearchButton).toBeVisible();
  await expect(googleHomePage.gmailLink).not.toBeVisible();
  await expect(googleHomePage.imagesLink).toBeVisible();
  await expect(googleHomePage.appsButton).toBeVisible();
  await expect(googleHomePage.signInLink).toBeVisible();
});
