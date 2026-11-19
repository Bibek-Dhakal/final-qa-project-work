import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export interface PaymentCardDetails {
  nameOnCard: string;
  cardNumber: string;
  cvc: string;
  expiryMonth: string;
  expiryYear: string;
}

export class CheckoutPage extends BasePage {
  readonly deliveryAddressBox: Locator;
  readonly commentTextarea: Locator;
  readonly placeOrderButton: Locator;

  readonly nameOnCardInput: Locator;
  readonly cardNumberInput: Locator;
  readonly cvcInput: Locator;
  readonly expiryMonthInput: Locator;
  readonly expiryYearInput: Locator;
  readonly payAndConfirmButton: Locator;
  readonly orderPlacedHeading: Locator;
  readonly downloadInvoiceLink: Locator;

  constructor(page: Page) {
    super(page);
    this.deliveryAddressBox = page.locator('#address_delivery');
    this.commentTextarea = page.locator('textarea[name="message"]');
    this.placeOrderButton = page.locator('a[href="/payment"]');

    this.nameOnCardInput = page.locator('input[data-qa="name-on-card"]');
    this.cardNumberInput = page.locator('input[data-qa="card-number"]');
    this.cvcInput = page.locator('input[data-qa="cvc"]');
    this.expiryMonthInput = page.locator('input[data-qa="expiry-month"]');
    this.expiryYearInput = page.locator('input[data-qa="expiry-year"]');
    this.payAndConfirmButton = page.locator('button[data-qa="pay-button"]');
    this.orderPlacedHeading = page.locator('h2[data-qa="order-placed"]');
    this.downloadInvoiceLink = page.locator('a.check_out', { hasText: 'Download Invoice' });
  }

  async verifyAddressAndPlaceOrder(comment: string): Promise<void> {
    await expect(this.deliveryAddressBox).toBeVisible();
    await this.commentTextarea.fill(comment);
    await this.placeOrderButton.click();
    await this.page.waitForURL('**/payment');
  }

  async completePayment(card: PaymentCardDetails): Promise<void> {
    await this.nameOnCardInput.fill(card.nameOnCard);
    await this.cardNumberInput.fill(card.cardNumber);
    await this.cvcInput.fill(card.cvc);
    await this.expiryMonthInput.fill(card.expiryMonth);
    await this.expiryYearInput.fill(card.expiryYear);
    await this.payAndConfirmButton.click();
  }

  async expectOrderPlaced(): Promise<void> {
    await expect(this.orderPlacedHeading).toBeVisible();
    await expect(this.orderPlacedHeading).toHaveText(/Order Placed!/i);
  }
}