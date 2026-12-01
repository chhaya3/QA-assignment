const { test, expect } = require('@playwright/test');
const { loginAndOpenProducts } = require('./helpers');

async function addItemsAndOpenCheckout(page) {
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
}

async function fillInfo(page, first, last, zip) {
  await page.locator('[data-test="firstName"]').fill(first);
  await page.locator('[data-test="lastName"]').fill(last);
  await page.locator('[data-test="postalCode"]').fill(zip);
}

test.describe('Checkout (standard_user)', () => {
  test.beforeEach(async ({ page }) => {
    await loginAndOpenProducts(page);
  });

  test('TC-19..24 complete order end to end, totals correct, cart emptied', async ({ page }) => {
    await addItemsAndOpenCheckout(page);
    await expect(page).toHaveURL(/checkout-step-one/);
    await fillInfo(page, 'Test', 'User', '400080');
    await page.locator('[data-test="continue"]').click();

    await expect(page).toHaveURL(/checkout-step-two/);
    await expect(page.locator('[data-test="subtotal-label"]')).toHaveText('Item total: $39.98');
    await expect(page.locator('[data-test="tax-label"]')).toHaveText('Tax: $3.20');
    await expect(page.locator('[data-test="total-label"]')).toHaveText('Total: $43.18');

    await page.locator('[data-test="finish"]').click();
    await expect(page).toHaveURL(/checkout-complete/);
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');

    await page.locator('[data-test="back-to-products"]').click();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
  });

  test('TC-26 empty First Name shows "First Name is required"', async ({ page }) => {
    await addItemsAndOpenCheckout(page);
    await page.locator('[data-test="continue"]').click();
    await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');
  });

  test('TC-28 missing postal code shows "Postal Code is required"', async ({ page }) => {
    await addItemsAndOpenCheckout(page);
    await page.locator('[data-test="firstName"]').fill('Test');
    await page.locator('[data-test="lastName"]').fill('User');
    await page.locator('[data-test="continue"]').click();
    await expect(page.locator('[data-test="error"]')).toContainText('Postal Code is required');
  });

  test('Special characters in checkout fields are accepted without crashing', async ({ page }) => {
    await addItemsAndOpenCheckout(page);
    await fillInfo(page, '<script>alert(1)</script>', "O'Neil-@#$%", '!@#$%');
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL(/checkout-step-two/);
  });
});
