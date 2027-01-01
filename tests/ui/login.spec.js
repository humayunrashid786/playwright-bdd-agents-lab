
const { test, expect } = require('../../fixtures/testFixtures');
const users = require('../../test-data/users.json');

test.describe('SauceDemo Login Tests', () => {

  test('TC001 - Successful login', async ({ page, loginPage }) => {
    await loginPage.navigate();
    await loginPage.login(
      users.validUser.username,
      users.validUser.password
    );

    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('TC002 - Invalid login', async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login(
      users.invalidUser.username,
      users.invalidUser.password
    );

    await expect(loginPage.errorMessage).toBeVisible();
  });

  test('TC003 - Locked-out user', async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login(
      users.lockedUser.username,
      users.lockedUser.password
    );

    await expect(loginPage.errorMessage).toContainText(
      'locked out'
    );
  });

});
