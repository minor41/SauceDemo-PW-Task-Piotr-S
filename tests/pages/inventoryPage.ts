export class InventoryPage {
  readonly page;
  constructor(page) { this.page = page; }
  async addProductToCart(productTestId) {
    await this.page.click(`[data-test="add-to-cart-${productTestId}"]`);
  }
  async gotoItemPageByName(name) {
    await this.page.click(`text=${name}`);
  }
  async cartCount() {
    const locator = this.page.locator('.shopping_cart_badge');
    return await locator.textContent();
  }
  async openCart() { await this.page.click('.shopping_cart_link'); }
}
