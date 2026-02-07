import { test, expect } from '@playwright/test';

test('Handle form and alerts on DemoQA', async ({ page }) => {
  // --- PART 1: Handle Alerts ---
  await page.goto('https://demoqa.com/alerts');
  
  page.on('dialog', async dialog => {
    console.log(`Alert message: ${dialog.message()}`);
    await dialog.accept(); 
  });

  await page.locator('#alertButton').click();

  // --- PART 2: Handle Form (Fill AFTER navigating back) ---
  await page.goto('https://demoqa.com/automation-practice-form');

  // Fill required fields
  await page.getByPlaceholder('First Name').fill('John');
  await page.getByPlaceholder('Last Name').fill('Doe');
  await page.getByText('Male', { exact: true }).click();
  await page.getByPlaceholder('Mobile Number').fill('1234567890');

  // Click submit (Using force because ads sometimes overlap the button on DemoQA)
  await page.locator('#submit').click({ force: true });

  // 3. Assert success message
  const successMessage = page.locator('#example-modal-sizes-title-lg');
  await expect(successMessage).toHaveText('Thanks for submitting the form');
});