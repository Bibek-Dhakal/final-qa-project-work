import { Locator, Page } from '@playwright/test';

const BLOCKED_AD_DOMAINS = [
  'doubleclick.net',
  'googlesyndication.com',
  'googleadservices.com',
  'adservice.google.com',
  'adtrafficquality.google',
];

const initializedPages = new WeakSet<Page>();

export class BasePage {
  readonly page: Page;
  readonly signupLoginLink: Locator;
  readonly productsLink: Locator;
  readonly cartLink: Locator;
  readonly logoutLink: Locator;
  readonly deleteAccountLink: Locator;
  readonly loggedInUserBanner: Locator;
  readonly consentAcceptButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.signupLoginLink = page.locator('a[href="/login"]').first();
    this.productsLink = page.locator('a[href="/products"]').first();
    this.cartLink = page.locator('header a[href="/view_cart"]').first();
    this.logoutLink = page.locator('a[href="/logout"]').first();
    this.deleteAccountLink = page.locator('a[href="/delete_account"]').first();
    this.loggedInUserBanner = page.locator('a', { hasText: 'Logged in as' }).first();
    this.consentAcceptButton = page.locator('button.fc-cta-consent, button:has-text("Consent")').first();
  }

  /**
   * Aborts third-party ad network scripts that cause intermittent vignette overlays
   * on automationexercise.com without affecting application functionality.
   */
  async enableAdBlocker(): Promise<void> {
    if (initializedPages.has(this.page)) {
      return;
    }
    initializedPages.add(this.page);

    await this.page.route('**/*', (route) => {
      const url = route.request().url();
      if (BLOCKED_AD_DOMAINS.some((domain) => url.includes(domain))) {
        return route.abort();
      }
      return route.continue();
    });

    await this.page.addLocatorHandler(this.consentAcceptButton, async () => {
      await this.consentAcceptButton.click().catch(() => undefined);
    });
  }

  async dismissConsentIfPresent(): Promise<void> {
    if (await this.consentAcceptButton.isVisible().catch(() => false)) {
      await this.consentAcceptButton.click().catch(() => undefined);
    }
  }

  async goto(path = '/'): Promise<void> {
    await this.enableAdBlocker();
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
    await this.dismissConsentIfPresent();
  }

  async goToLogin(): Promise<void> {
    await this.signupLoginLink.click();
  }

  async goToProducts(): Promise<void> {
    await this.productsLink.click();
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }
}