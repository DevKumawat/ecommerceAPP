import { test, expect } from '@playwright/test';

test('renders product grid on home page', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('header')).toBeVisible();
  await page.waitForSelector('a[href^="/product/"]', { timeout: 15000 });
  const cards = page.locator('a[href^="/product/"]');
  expect(await cards.count()).toBeGreaterThan(0);
});

test('category filter updates product list', async ({ page }) => {
  await page.goto('/');
  await page.waitForSelector('input[type="checkbox"]', { timeout: 15000 });
  const firstCheckbox = page.locator('input[type="checkbox"]').first();
  await firstCheckbox.click();
  await expect(page).toHaveURL(/categories=/);
});

test('sort dropdown changes url', async ({ page }) => {
  await page.goto('/');
  await page.waitForSelector('select', { timeout: 15000 });
  await page.selectOption('select', 'price_asc');
  await expect(page).toHaveURL(/sort=price_asc/);
});

test('filters persist on page refresh', async ({ page }) => {
  await page.goto('/?categories=1&sort=price_desc');
  await page.waitForSelector('select', { timeout: 15000 });
  const checkbox = page.locator('input[type="checkbox"]').first();
  await expect(checkbox).toBeChecked();
  const select = page.locator('select');
  await expect(select).toHaveValue('price_desc');
});
