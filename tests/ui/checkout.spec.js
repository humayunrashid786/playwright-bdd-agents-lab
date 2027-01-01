
const { test, expect } = require('@playwright/test');
const { CheckoutPage } = require('../../pages/CheckoutPage');

test.describe('SauceDemo Checkout Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');

    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('.shopping_cart_link').click();
    await page.locator('[data-test="checkout"]').click();
  });

  test('TC011 - Verify checkout information validation', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.continueToOverview();

    await expect(page.locator(checkoutPage.errorMessage))
      .toContainText('First Name is required');
  });

  test('TC012 - Verify checkout with missing postal code', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.fillCheckoutInformation('Humayun', 'Rashid', '');
    await checkoutPage.continueToOverview();

    await expect(page.locator(checkoutPage.errorMessage))
      .toContainText('Postal Code is required');
  });

  test('TC013 - Complete successful purchase', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.fillCheckoutInformation(
      'Test',
      'User',
      '700001'
    );

    await checkoutPage.continueToOverview();

    await expect(page).toHaveURL(/checkout-step-two/);
    await expect(page.locator('.cart_item')).toHaveCount(1);

    await checkoutPage.finishCheckout();

    await expect(page).toHaveURL(/checkout-complete/);
    await expect(page.locator(checkoutPage.completeHeader))
      .toHaveText('Thank you for your order!');
  });

});
