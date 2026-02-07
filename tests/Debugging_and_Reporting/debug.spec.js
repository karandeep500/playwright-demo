import { test, expect } from '@playwright/test';

test('Locate and add specific item to cart', async ({ page }) => {
  // 1. Visit saucedemo.com
  await page.goto('https://www.saucedemo.com/');

  // Log in (SauceDemo requires login to see products)
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // 2. Locate item by text inside product card and 
  // 3. Click 'Add to cart' using .filter()
  const productCard = page.locator('.inventory_item').filter({ 
    hasText: 'Sauce Labs Golden Backpack' 
  });

  // Click the button specifically within that filtered card
  await productCard.getByRole('button', { name: 'Add to cart' }).click();

  // Verify it worked (Button text usually changes to 'Remove')
  await expect(productCard.getByRole('button')).toHaveText('Remove');
});