
const { test, expect } = require('@playwright/test');

test('Open SauceDemo website', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await expect(page).toHaveTitle(/Swag Labs/);

    await expect(
        page.getByPlaceholder('Username')
    ).toBeVisible();

    await expect(
        page.getByPlaceholder('Password')
    ).toBeVisible();

    console.log('SauceDemo website opened successfully');
});
