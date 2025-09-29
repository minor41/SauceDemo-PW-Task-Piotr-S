import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/loginPage';
import { InventoryPage } from './pages/inventoryPage';
import { CartPage } from './pages/cartPage';

test.describe('Add to cart feature', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory.html/);
  });

  test('add single item to cart and verify', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addProductToCart('sauce-labs-backpack');
    expect(await inventory.cartCount()).toBe('1');
    await inventory.openCart();
    const cart = new CartPage(page);
    await expect(cart.hasItem('Sauce Labs Backpack')).toBeVisible();
  });

  test('remove item from cart and verify empty', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.addProductToCart('sauce-labs-backpack');
  await inventory.openCart();

  const cart = new CartPage(page);
  await expect(cart.hasItem('Sauce Labs Backpack')).toBeVisible();

  // Remove the item
  await cart.removeItemByName('Sauce Labs Backpack');

  // Assert the cart is empty
  expect(await cart.isCartEmpty()).toBeTruthy();
});
});
