// @ts-check
import { test, expect } from '@playwright/test';

test('verify google title', async ({ page }) => {
  // 2. Write test to visit google.com
  await page.goto('https://www.google.com');

  // 3. Verify title contains 'Google'
  await expect(page).toHaveTitle(/Google/);
});