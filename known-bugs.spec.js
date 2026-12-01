/**
 * Tests that document the real bugs we found (see GitHub Issues).
 *
 * Each test asserts the CORRECT behaviour. Because the site is broken, the
 * assertion fails, and test.fail() tells Playwright "this failure is expected".
 * So the suite stays green while the bug is documented. When a bug is fixed
 * the test will start passing and Playwright will flag it, reminding us to
 * remove test.fail().
 */
const { test, expect } = require('@playwright/test');
const { login, loginAndOpenProducts, sortBy, productNames } = require('./helpers');

test.describe('Known bugs (expected to fail)', () => {
  test('BUG-01 problem_user: every product should have its own image', async ({ page }) => {
    test.fail(); // known bug BUG-01
    await loginAndOpenProducts(page, 'problem_user');
    const srcs = await page.locator('img.inventory_item_img').evaluateAll((imgs) => imgs.map((i) => i.getAttribute('src')));
    expect(new Set(srcs).size).toBe(srcs.length);
  });

  test('BUG-02 problem_user: sorting Name (Z to A) should reorder products', async ({ page }) => {
    test.fail(); // known bug BUG-02
    await loginAndOpenProducts(page, 'problem_user');
    await sortBy(page, 'za');
    const names = await productNames(page);
    expect(names).toEqual([...names].sort().reverse());
  });

  test('BUG-03 problem_user: Last Name field should accept input', async ({ page }) => {
    test.fail(); // known bug BUG-03
    await loginAndOpenProducts(page, 'problem_user');
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('Test');
    await page.locator('[data-test="lastName"]').fill('User');
    await expect(page.locator('[data-test="lastName"]')).toHaveValue('User');
    await expect(page.locator('[data-test="firstName"]')).toHaveValue('Test');
  });

  test('BUG-04 performance_glitch_user: login should finish within 2 seconds', async ({ page }) => {
    test.fail(); // known bug BUG-04
    const start = Date.now();
    await login(page, 'performance_glitch_user');
    await expect(page).toHaveURL(/inventory\.html/);
    expect(Date.now() - start).toBeLessThan(2000);
  });

  test('BUG-05 standard_user: checkout with an empty cart should be blocked', async ({ page }) => {
    test.fail(); // known bug BUG-05
    await loginAndOpenProducts(page);
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await expect(page).not.toHaveURL(/checkout-step-one/);
  });
});
