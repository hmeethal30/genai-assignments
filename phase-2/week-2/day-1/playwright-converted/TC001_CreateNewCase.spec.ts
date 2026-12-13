import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

// TODO: Replace with actual data from Excel file "CreateCase"
const testData = [
  {
    search: 'Cases',
    salutation: 'Mr.',
    firstName: 'John',
    lastName: 'Doe',
    status: 'New',
    origin: 'Phone',
    subject: 'Test Case Subject',
    description: 'Test Case Description'
  }
];

test.describe('TC_001_Create New Case', () => {
  test('Creates and verifies a new Salesforce Case using data from Excel', async ({ page }) => {
    for (const data of testData) {
      const loginPage = new LoginPage(page);
      await loginPage.enterUsername();
      await loginPage.enterPassword();
      await loginPage.clickLogin();
      await loginPage.clickAppLauncher();
      await loginPage.clickViewAll();
      await loginPage.enterSearchField(data.search);
      await loginPage.clickCasesLink();
      await loginPage.clickNewCase();
      await loginPage.clickContactName();
      await loginPage.clickNewContact();
      await loginPage.selectSalutation(data.salutation);
      await loginPage.enterFirstName(data.firstName);
      await loginPage.enterLastName(data.lastName);
      await loginPage.clickSave();
      await loginPage.selectStatus(data.status);
      await loginPage.selectCaseOrigin(data.origin);
      await loginPage.enterSubject(data.subject);
      await loginPage.enterDescription(data.description);
      await loginPage.clickSaveCase();
      await loginPage.verifyCreatedCase(data.firstName);
    }
  });
});