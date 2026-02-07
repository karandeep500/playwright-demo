class PracticeFormPage {
  constructor(page) {
    this.page = page;
    // 2. Move locators here (Abstraction)
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.genderMaleRadio = page.getByText('Male', { exact: true });
    this.mobileInput = page.getByPlaceholder('Mobile Number');
    this.submitButton = page.locator('#submit');
    this.successModal = page.locator('#example-modal-sizes-title-lg');
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/automation-practice-form');
  }

  async fillForm(firstName, lastName, mobile) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.genderMaleRadio.click();
    await this.mobileInput.fill(mobile);
  }

  async submit() {
    // Using force: true to bypass potential ad overlays
    await this.submitButton.click({ force: true });
  }
}

module.exports = { PracticeFormPage };