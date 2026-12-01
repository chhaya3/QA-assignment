const { test, expect } = require('@playwright/test');
const { login, loginAndOpenProducts } = require('./helpers');

const error = (page) => page.locator('[data-test="error"]');

test.describe('Login module', () => {
  test('TC-01 valid credentials open the Products page', async ({ page }) => {
    await loginAndOpenProducts(page);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);
  });

  test('TC-02 invalid password shows an error and stays on login', async ({ page }) => {
    await login(page, 'standard_user', 'wrong123');
    await expect(error(page)).toContainText('Username and password do not match');
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('TC-03 invalid username shows an error', async ({ page }) => {
    await login(page, 'wrong_user', 'secret_sauce');
    await expect(error(page)).toContainText('Username and password do not match');
  });

  test('TC-04 empty username and password shows "Username is required"', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-test="login-button"]').click();
    await expect(error(page)).toContainText('Username is required');
  });

  test('TC-05 empty password shows "Password is required"', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="login-button"]').click();
    await expect(error(page)).toContainText('Password is required');
  });

  test('TC-06 locked_out_user cannot log in', async ({ page }) => {
    await login(page, 'locked_out_user');
    await expect(error(page)).toContainText('Sorry, this user has been locked out');
  });

  test('TC-07 password field is masked', async ({ page }) => {
    await page.goto('/');
    const password = page.locator('[data-test="password"]');
    await password.fill('secret_sauce');
    await expect(password).toHaveAttribute('type', 'password');
  });

  test('TC-09 username is case sensitive', async ({ page }) => {
    await login(page, 'STANDARD_USER');
    await expect(error(page)).toContainText('Username and password do not match');
  });

  test('TC-10 logout returns to the login page', async ({ page }) => {
    await loginAndOpenProducts(page);
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('[data-test="logout-sidebar-link"]').click();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
