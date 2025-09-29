export class CartPage {
  readonly page;
  constructor(page) { this.page = page; }
  itemNames() {
    return this.page.locator('.cart_item .inventory_item_name');
  }
  hasItem(name) {
    return this.page.locator(`.cart_item .inventory_item_name:has-text("${name}")`);
  }

  async removeItemByName(name: string) {
    // Each cart item block contains a button with data-test remove
    const item = this.page.locator(`.cart_item:has-text("${name}")`);
    await item.locator('button:has-text("Remove")').click();
  }

  async isCartEmpty() {
    return await this.page.locator('.cart_item').count() === 0;
  }
}
