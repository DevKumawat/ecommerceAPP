import { test, expect } from '@playwright/test';

test('navigates to product detail and shows info', async ({ page }) => {
  await page.goto('/');
  await page.waitForSelector('a[href^="/product/"]', { timeout: 15000 });
  const firstCard = page.locator('a[href^="/product/"]').first();
  await firstCard.click();
  await expect(page).toHaveURL(/\/product\/\d+/);
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('button', { hasText: 'Add to My Cart' })).toBeVisible();
});

test('back button navigates to home', async ({ page }) => {
  await page.goto('/product/4');
  await page.waitForSelector('button:has-text("Back to Home")', { timeout: 15000 });
  await page.click('button:has-text("Back to Home")');
  await expect(page).toHaveURL('/');
});
