
const { test, expect } = require('@playwright/test');
const { CartPage } = require('../../pages/CartPage');

test.describe('SauceDemo Cart Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');

    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('.shopping_cart_link').click();
  });

  test('TC008 - Verify cart contains added product', async ({ page }) => {
    const cartPage = new CartPage(page);

    await expect(page.locator('.cart_item')).toHaveCount(1);
    await expect(page.locator('.inventory_item_name'))
      .toHaveText('Sauce Labs Backpack');

    expect(await cartPage.getCartItemCount()).toBe(1);
  });

  test('TC009 - Remove product from cart', async ({ page }) => {
    const cartPage = new CartPage(page);

    await cartPage.removeProduct();

    expect(await cartPage.getCartItemCount()).toBe(0);
  });

  test('TC010 - Verify checkout button navigation', async ({ page }) => {
    const cartPage = new CartPage(page);

    await cartPage.clickCheckout();

    await expect(page).toHaveURL(/checkout-step-one/);
    await expect(page.locator('[data-test="firstName"]')).toBeVisible();
  });

});
