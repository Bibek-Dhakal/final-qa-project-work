import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly sliderSection: Locator;
  readonly featuredItemsHeading: Locator;
  readonly logoImage: Locator;

  constructor(page: Page) {
    super(page);
    this.sliderSection = page.locator('#slider');
    this.featuredItemsHeading = page.getByRole('heading', { name: /Features Items/i });
    this.logoImage = page.locator('img[alt="Website for automation practice"]');
  }

  async open(): Promise<void> {
    await this.goto('/');
  }

  async expectHomeVisible(): Promise<void> {
    await expect(this.logoImage).toBeVisible();
    await expect(this.featuredItemsHeading).toBeVisible();
  }
}