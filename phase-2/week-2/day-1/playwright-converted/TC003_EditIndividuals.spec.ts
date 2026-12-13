import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

// TODO: Replace with actual data from EditIndividuals Excel file
const testData = [
  { search: 'John Doe', fName: 'John', lName: 'Smith' },
  { search: 'Jane Smith', fName: 'Jane', lName: 'Johnson' },
];

test.describe('TC003_EditIndividuals', () => {
  test.beforeEach(async ({ page }) => {
    // Test metadata setup (for logging/reporting purposes)
    const testMetadata = {
      testcaseName: 'TC003_EditIndividuals',
      testDescription: 'Verify that existing Individual records can be edited and updated successfully',
      authors: 'Hari',
      category: 'Regression',
      excelFileName: 'EditIndividuals',
    };
  });

  testData.forEach((data) => {
    test(`Edit Individual - Search: ${data.search}, Name: ${data.fName} ${data.lName}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.enterUsername();
      await loginPage.enterPassword();
      await loginPage.clickLogin();
      await loginPage.clickAppLauncher();
      await loginPage.clickViewAll();
      await loginPage.enterSearchField(data.search);
      await loginPage.clickIndividualsLink();
      await loginPage.clickShowActionDD();
      await loginPage.clickEditLink();
      await loginPage.selectSalutationOnEdit();
      await loginPage.enterFirstName(data.fName);
      await loginPage.enterLastName(data.lName);
      await loginPage.clickSaveButton();
      await loginPage.verifyEditIndividuals(data.fName);
    });
  });
});