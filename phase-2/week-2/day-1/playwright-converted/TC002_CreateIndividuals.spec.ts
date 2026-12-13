import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

// TODO: Replace with actual data from CreateIndividuals Excel file
const testData = [
  { search: 'Individual', fName: 'John', lName: 'Doe' },
  { search: 'Individual', fName: 'Jane', lName: 'Smith' },
];

test.describe('TC002_CreateIndividuals', () => {
  test.beforeEach(async ({ page }) => {
    // Test metadata setup
    const testcaseName = 'TC002_CreateIndividuals';
    const testDescription = 'Verify that Individual records can be created successfully using provided data';
    const authors = 'Hari';
    const category = 'Regression';
    const excelFileName = 'CreateIndividuals';
  });

  testData.forEach((data) => {
    test(`Create Individual with ${data.fName} ${data.lName}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.enterUsername();
      await loginPage.enterPassword();
      await loginPage.clickLogin();
      await loginPage.clickAppLauncher();
      await loginPage.clickViewAll();
      await loginPage.enterSearchField(data.search);
      await loginPage.clickIndividualsLink();
      await loginPage.clickNewButton();
      await loginPage.selectSalutation();
      await loginPage.enterFirstName(data.fName);
      await loginPage.enterLastName(data.lName);
      await loginPage.clickSaveButton();
      await loginPage.verifyCreateIndividuals(data.lName);
    });
  });
});