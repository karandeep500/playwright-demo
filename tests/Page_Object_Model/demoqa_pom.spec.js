const { test, expect } = require('@playwright/test');
const { PracticeFormPage } = require('../Page_Object_Model/PracticeFormPage');

test('Handle form using POM', async ({ page }) => {
  // 3. Rewrite tests using POM
  const formPage = new PracticeFormPage(page);

  await formPage.navigate();
  
  // Notice how clean the actions are now
  await formPage.fillForm('John', 'Doe', '1234567890');
  await formPage.submit();

  // Assertions should stay in the test file
  await expect(formPage.successModal).toHaveText('Thanks for submitting the form');
});