import { test, expect } from '@playwright/test';

test('Hybrid Mock Test: Faking API Success to Bypass 403', async ({ page }) => {
  // 1. Setup Network Interception (Mocking)
  // This watches for any POST request to the login endpoint
  await page.route('**/api/login', async route => {
    await route.fulfill({
      status: 200, // We force a success status
      contentType: 'application/json',
      body: JSON.stringify({
        token: 'fake-jwt-token-123', // We provide a fake token
        user: 'Karandeep'
      })
    });
  });

  // 2. Perform the action in the UI that triggers the API
  await page.goto('https://reqres.in/');
  
  // Click the Login/Post example on the ReqRes page
  await page.click('li[data-id="login-success"]');

  // 3. Verify the UI reflects the "Mocked" success
  // On ReqRes, successful calls show a 200 status in the UI
  const responseCode = page.locator('.response-code');
  await expect(responseCode).toHaveText('200'); // This will now pass!
  
  // Verify the fake token is visible in the UI output
  const responseBody = page.locator('.response-content');
  await expect(responseBody).toContainText('fake-jwt-token-123');
});