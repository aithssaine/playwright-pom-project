import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class GoogleHomePage extends BasePage {
  readonly logo: Locator;
  readonly gmailLink: Locator;
  readonly imagesLink: Locator;
  readonly appsButton: Locator;
  readonly signInLink: Locator;
  readonly searchInput: Locator;
  readonly voiceSearchButton: Locator;
  readonly imageSearchButton: Locator;
  readonly searchButton: Locator;
  readonly luckySearchButton: Locator;
  readonly languageOptions: Locator;
  readonly settingsButton: Locator;
  readonly searchSettingsLink: Locator;
  readonly advancedSearchLink: Locator;
  readonly searchHistoryLink: Locator;
  readonly searchHelpLink: Locator;
  readonly aboutLink: Locator;
  readonly advertisingLink: Locator;
  readonly businessLink: Locator;
  readonly howSearchWorksLink: Locator;
  readonly privacyLink: Locator;
  readonly termsLink: Locator;

  constructor(page: Page) {
    super(page);
    this.logo = page.locator('svg[aria-label="Google"], img[alt="Google"]');
    this.gmailLink = page.getByRole('link', { name: 'Gmail' });
    this.imagesLink = page.getByRole('link', { name: /images|rechercher des images/i });
    this.appsButton = page.getByRole('button', { name: /Google apps|Applications Google/i });
    this.signInLink = page.getByRole('link', { name: /sign in|connexion/i });
    this.searchInput = page.locator('textarea[name="q"], input[name="q"]');
    this.voiceSearchButton = page.getByRole('button', {
      name: /voice search|recherche vocale/i,
    });
    this.imageSearchButton = page.getByRole('button', {
      name: /search by image|rechercher par image/i,
    });
    this.searchButton = page.getByRole('button', { name: /Google Search|Recherche Google/i }).first();
    this.luckySearchButton = page.getByRole('button', {
      name: /I'?m Feeling Lucky|J'ai de la chance/i,
    });
    this.languageOptions = page.locator('a[href*="/setprefs"]');
    this.settingsButton = page.getByRole('button', { name: /Settings|Paramètres/i });
    this.searchSettingsLink = page.locator('a[href*="/preferences"]');
    this.advancedSearchLink = page.locator('a[href*="/advanced_search"]');
    this.searchHistoryLink = page.locator('a[href*="/history/"]');
    this.searchHelpLink = page.locator('a[href*="support.google.com/websearch"]');
    this.aboutLink = page.locator('a[href*="about.google"]');
    this.advertisingLink = page.locator('a[href*="/ads/"]');
    this.businessLink = page.locator('a[href*="/services/"]');
    this.howSearchWorksLink = page.locator('a[href*="/search/howsearchworks"]');
    this.privacyLink = page.locator('a[href*="policies.google.com/privacy"]');
    this.termsLink = page.locator('a[href*="policies.google.com/terms"]');
  }

  async open(): Promise<void> {
    await this.goto('https://www.google.com');
  }

  async search(query: string): Promise<void> {
    await this.searchInput.fill(query);
    await this.searchInput.press('Enter');
  }
}
