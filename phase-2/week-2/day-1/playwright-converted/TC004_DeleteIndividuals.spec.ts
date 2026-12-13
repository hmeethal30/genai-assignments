import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AppLauncher } from '../pages/AppLauncher';
import { ViewAll } from '../pages/ViewAll';
import { IndividualsSearch } from '../pages/IndividualsSearch';
import { ActionDropdown } from '../pages/ActionDropdown';
import { DeleteConfirmation } from '../pages/DeleteConfirmation';

// TODO: Replace with actual data from DeleteIndividuals.xlsx
const testData = [
  { search: 'Individual', name: 'John Doe', verifyMsg: 'Individual deleted successfully' },
  { search: 'Individual', name: 'Jane Smith', verifyMsg: 'Individual deleted successfully' },
];

test.describe('TC004_DeleteIndividuals', () => {
  test.beforeEach(async ({ page }) => {
    // Test metadata setup
    const testcaseName = 'TC004_DeleteIndividuals';
    const testDescription = 'Verify that Individual records can be deleted successfully';
    const authors = 'Hari';
    const category = 'Regression';
    const excelFileName = 'DeleteIndividuals';
  });

  testData.forEach((data) => {
    test(`Delete Individual - ${data.name}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.enterUsername();
      await loginPage.enterPassword();
      await loginPage.clickLogin();

      const appLauncher = new AppLauncher(page);
      await appLauncher.clickAppLauncher();

      const viewAll = new ViewAll(page);
      await viewAll.clickViewAll();
      await viewAll.enterSearchField(data.search);
      await viewAll.clickIndividualsLink();

      const individualsSearch = new IndividualsSearch(page);
      await individualsSearch.enterIndividualSearchField(data.name);

      const actionDropdown = new ActionDropdown(page);
      await actionDropdown.clickShowActionDD();
      await actionDropdown.clickDeleteLink();

      const deleteConfirmation = new DeleteConfirmation(page);
      await deleteConfirmation.clickPoupDeleteButton();
      await deleteConfirmation.verifyDeleteIndividuals(data.verifyMsg);
    });
  });
});