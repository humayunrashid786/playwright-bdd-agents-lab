
class CartPage {
  constructor(page) {
    this.page = page;

    this.cartItems = '.cart_item';
    this.productName = '.inventory_item_name';
    this.productPrice = '.inventory_item_price';
    this.removeButton = 'button:has-text("Remove")';
    this.checkoutButton = '[data-test="checkout"]';
    this.continueShoppingButton = '[data-test="continue-shopping"]';
  }

  async getCartItemCount() {
    return await this.page.locator(this.cartItems).count();
  }

  async getProductNames() {
    return await this.page.locator(this.productName).allTextContents();
  }

  async getProductPrices() {
    return await this.page.locator(this.productPrice).allTextContents();
  }

  async removeProduct() {
    await this.page.locator(this.removeButton).first().click();
  }

  async clickCheckout() {
    await this.page.locator(this.checkoutButton).click();
  }

  async continueShopping() {
    await this.page.locator(this.continueShoppingButton).click();
  }
}

module.exports = { CartPage };
