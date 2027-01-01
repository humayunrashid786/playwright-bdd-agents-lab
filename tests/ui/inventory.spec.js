
const { test, expect } = require('../../fixtures/testFixtures');
const { InventoryPage } = require('../../pages/InventoryPage');
const users = require('../../test-data/users.json');

test.describe('SauceDemo Inventory Tests', () => {

  test.beforeEach(async ({ page, loginPage }) => {
    await loginPage.navigate();
    await loginPage.login(
      users.validUser.username,
      users.validUser.password
    );
  });

  test('TC004 - Verify inventory page title', async ({ page, loginPage }) => {
    const inventoryPage = new InventoryPage(page);

    await expect(page).toHaveURL(/inventory/);
    await expect(inventoryPage.pageTitle).toHaveText('Products');
  });

  test('TC005 - Verify product count', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await expect(inventoryPage.productItems).toHaveCount(6);
  });

  test('TC006 - Verify product sorting by price low to high', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortProducts('lohi');

    const prices = await inventoryPage.productPrices.allTextContents();

    const numericPrices = prices.map(price =>
      Number(price.replace('$', ''))
    );

    expect(numericPrices).toEqual(
      [...numericPrices].sort((a, b) => a - b)
    );
  });

  test('TC007 - Add product to cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.addProductToCart('Sauce Labs Backpack');

    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

});
