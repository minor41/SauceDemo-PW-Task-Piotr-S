import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/loginPage';

test.describe('Login feature', () => {
  test('successful login with valid credentials', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory.html/);

    // Open side menu and check logout button
    await page.click('#react-burger-menu-btn');
    const logoutLink = page.locator('#logout_sidebar_link');
    await expect(logoutLink).toBeVisible();
  });

  test('Locked out user login shows error', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('locked_out_user', 'secret_sauce');
    const err = await login.getError();
    await expect(err).toEqual("Epic sadface: Sorry, this user has been locked out.");
  });
});
