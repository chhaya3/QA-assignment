const { expect } = require('@playwright/test');

const PASSWORD = 'secret_sauce';

/** Open the site and log in. Defaults to standard_user. */
async function login(page, username = 'standard_user', password = PASSWORD) {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-button"]').click();
}

/** Log in as a user and make sure the Products page opened. */
async function loginAndOpenProducts(page, username = 'standard_user') {
  await login(page, username);
  await expect(page).toHaveURL(/inventory\.html/);
}

/** Select a sort option: 'az' | 'za' | 'lohi' | 'hilo' */
async function sortBy(page, option) {
  await page.locator('[data-test="product-sort-container"]').selectOption(option);
}

async function productNames(page) {
  return page.locator('[data-test="inventory-item-name"]').allTextContents();
}

async function productPrices(page) {
  const texts = await page.locator('[data-test="inventory-item-price"]').allTextContents();
  return texts.map((t) => parseFloat(t.replace('$', '')));
}

module.exports = { PASSWORD, login, loginAndOpenProducts, sortBy, productNames, productPrices };
