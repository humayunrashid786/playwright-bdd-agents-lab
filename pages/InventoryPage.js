
class InventoryPage {
  constructor(page) {
    this.page = page;

    this.pageTitle = page.locator('.title');
    this.productItems = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async getPageTitle() {
    return await this.pageTitle.textContent();
  }

  async getProductCount() {
    return await this.productItems.count();
  }

  async getProductNames() {
    return await this.productNames.allTextContents();
  }

  async sortProducts(option) {
    await this.sortDropdown.selectOption(option);
  }

  async addProductToCart(productName) {
    const product = this.page.locator('.inventory_item').filter({
      hasText: productName
    });

    await product.locator('button').click();
  }

  async openCart() {
    await this.cartIcon.click();
  }
}

module.exports = { InventoryPage };
