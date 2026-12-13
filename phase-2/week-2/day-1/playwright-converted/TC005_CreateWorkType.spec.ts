import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

// TODO: Replace with actual data from Excel file "CreateWorkTypeGroup"
const testData = [
  {
    search: 'Work Type',
    name: 'Sample Work Type Group',
    desc: 'Sample Description',
    dd: 'Sample Type',
    verifyMsg: 'Work Type Group created successfully'
  }
];

test.describe('TC005_CreateWorkType', () => {
  test.beforeEach(async ({ page }) => {
    // Test metadata setup (for reporting purposes)
    test.info().annotations = [
      { type: 'testcaseName', description: 'TC005_CreateWorkType' },
      { type: 'testDescription', description: 'Verify that a new Work Type can be created successfully using Excel input data' },
      { type: 'authors', description: 'Hari' },
      { type: 'category', description: 'Regression' }
    ];
  });

  testData.forEach((data) => {
    test('Create Work Type with search: ' + data.search, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.enterUsername();
      await loginPage.enterPassword();
      await loginPage.clickLogin();
      await loginPage.clickAppLauncher();
      await loginPage.clickViewAll();
      await loginPage.enterSearchField(data.search);
      await loginPage.clickWorkTypeGroupLink();
      await loginPage.clickWorkTypeGroupTab();
      await loginPage.clickNewWorkTypeGroup();
      await loginPage.enterWorkTypeGroupName(data.name);
      await loginPage.enterWorkTypeDesc(data.desc);
      await loginPage.selectGroupType();
      await loginPage.clickWorkTypeSaveButton();
      await loginPage.verifyWorkTypeGroups(data.verifyMsg);
    });
  });
});