import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
});

test('add product to cart and see it in cart page', async ({ page }) => {
  await page.goto('/');
  await page.waitForSelector('a[href^="/product/"]', { timeout: 15000 });
  await page.locator('a[href^="/product/"]').first().click();
  await page.waitForSelector('button:has-text("Add to My Cart")', { timeout: 15000 });
  await page.click('button:has-text("Add to My Cart")');
  await expect(page.locator('button', { hasText: 'Already in Cart' })).toBeVisible();

  await page.goto('/cart');
  await expect(page.locator('h1')).toHaveText('Shopping Cart');
  await expect(page.locator('main')).toContainText('in your cart');
});

test('remove item from cart', async ({ page }) => {
  await page.goto('/');
  await page.waitForSelector('a[href^="/product/"]', { timeout: 15000 });
  await page.locator('a[href^="/product/"]').first().click();
  await page.waitForSelector('button:has-text("Add to My Cart")', { timeout: 15000 });
  await page.click('button:has-text("Add to My Cart")');
  await page.goto('/cart');
  await page.waitForSelector('button:has-text("✕")', { timeout: 10000 });
  await page.click('button:has-text("✕")');
  await expect(page.locator('text=Your cart is empty')).toBeVisible();
});

test('footer shows cart count and total', async ({ page }) => {
  await page.goto('/');
  const footer = page.locator('footer');
  await expect(footer).toContainText('in cart');
  await expect(footer).toContainText('$');
});
