const { test, expect } = require('@playwright/test');
const { loginAndOpenProducts, sortBy, productNames, productPrices } = require('./helpers');

test.describe('Products and cart (standard_user)', () => {
  test.beforeEach(async ({ page }) => {
    await loginAndOpenProducts(page);
  });

  test('TC-13 all four sort options work', async ({ page }) => {
    await sortBy(page, 'az');
    let names = await productNames(page);
    expect(names).toEqual([...names].sort());

    await sortBy(page, 'za');
    names = await productNames(page);
    expect(names).toEqual([...names].sort().reverse());

    await sortBy(page, 'lohi');
    let prices = await productPrices(page);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));

    await sortBy(page, 'hilo');
    prices = await productPrices(page);
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('TC-14 add to cart updates the badge', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
  });

  test('TC-15 cart shows the added product details', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    const item = page.locator('[data-test="inventory-item"]');
    await expect(item).toHaveCount(1);
    await expect(item.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
    await expect(item.locator('[data-test="inventory-item-price"]')).toHaveText('$29.99');
    await expect(item.locator('[data-test="item-quantity"]')).toHaveText('1');
  });

  test('TC-16 remove from cart empties the cart and badge', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(0);
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
  });

  test('TC-17 continue shopping returns to Products', async ({ page }) => {
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="continue-shopping"]').click();
    await expect(page).toHaveURL(/inventory\.html/);
  });
});
