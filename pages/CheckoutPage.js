
class CheckoutPage {
  constructor(page) {
    this.page = page;

    // Checkout information fields
    this.firstNameInput = '[data-test="firstName"]';
    this.lastNameInput = '[data-test="lastName"]';
    this.postalCodeInput = '[data-test="postalCode"]';

    // Navigation buttons
    this.continueButton = '[data-test="continue"]';
    this.cancelButton = '[data-test="cancel"]';
    this.finishButton = '[data-test="finish"]';

    // Validation and confirmation
    this.errorMessage = '[data-test="error"]';
    this.completeHeader = '.complete-header';
  }

  async fillCheckoutInformation(firstName, lastName, postalCode) {
    await this.page.locator(this.firstNameInput).fill(firstName);
    await this.page.locator(this.lastNameInput).fill(lastName);
    await this.page.locator(this.postalCodeInput).fill(postalCode);
  }

  async continueToOverview() {
    await this.page.locator(this.continueButton).click();
  }

  async finishCheckout() {
    await this.page.locator(this.finishButton).click();
  }

  async getErrorMessage() {
    return await this.page.locator(this.errorMessage).textContent();
  }

  async getConfirmationMessage() {
    return await this.page.locator(this.completeHeader).textContent();
  }
}

module.exports = { CheckoutPage };
