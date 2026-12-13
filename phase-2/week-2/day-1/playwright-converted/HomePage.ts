import { Page, expect } from '@playwright/test';
import { CasePage } from './CasePage';
import { LegalEntity } from './LegalEntity';
import { CreateLegalEntityPage } from './CreateLegalEntityPage';
import { LeadsPage } from './LeadsPage';
import { AccountPage } from './AccountPage';
import { IndividualsPage } from './IndividualsPage';
import { WorkTypeGroupPage } from './WorkTypeGroupPage';
import { OpportunityPage } from './OpportunityPage';
import { TasksPage } from './TasksPage';
import { ContactPage } from './ContactPage';

export class HomePage {
  constructor(protected readonly page: Page) {}

  async verifyHomePage(): Promise<HomePage> {
    // verifyDisplayed -> visibility assertion
    await expect(this.page.locator("xpath=//span[text()='Home']")).toBeVisible();
    return this;
  }

  async clickAppLauncher(): Promise<HomePage> {
    await this.page.locator("xpath=//div[@class='slds-icon-waffle']").click();
    return this;
  }

  async clickViewAll(): Promise<HomePage> {
    await this.page.locator("xpath=//button[text()='View All']").click();
    return this;
  }

  async enterSearchField(search: string): Promise<HomePage> {
    await this.page.locator("xpath=//input[@placeholder='Search apps or items...']").fill(search);
    return this;
  }

  async clickCasesLink(): Promise<CasePage> {
    await this.page.locator("xpath=(//p[@class='slds-truncate']/mark[text()='Cases'])[1]").click();
    return new CasePage(this.page);
  }

  async clickLegalEntity(): Promise<LegalEntity> {
    await this.page.locator("xpath=(//p[@class='slds-truncate']/mark[text()='Legal Entities'])").click();
    return new LegalEntity(this.page);
  }

  async enterAppName(search: string): Promise<CreateLegalEntityPage> {
    await this.page.locator("xpath=//input[@placeholder='Search apps or items...']").fill(search);
    return new CreateLegalEntityPage(this.page);
  }

  async clickLeadsTab(): Promise<LeadsPage> {
    // JS click -> forced click; the fixed pause is replaced by auto-waiting
    await this.page.locator("xpath=//a[@title='Leads']").click({ force: true });
    return new LeadsPage(this.page);
  }

  async selectApp(selectApp: string): Promise<AccountPage> {
    await this.page.locator("xpath=//input[@placeholder='Search apps or items...']").fill(selectApp);
    await this.page.locator(`xpath=(//mark[text()='${selectApp}'])[3]`).click();
    return new AccountPage(this.page);
  }

  async clickIndividualsLink(): Promise<IndividualsPage> {
    await this.page.locator("xpath=//mark[text()='Individuals']").click();
    return new IndividualsPage(this.page);
  }

  async clickWorkTypeGroupLink(): Promise<WorkTypeGroupPage> {
    await this.page.locator("xpath=//mark[text()='Work Type']").click();
    return new WorkTypeGroupPage(this.page);
  }

  async clickSales(): Promise<HomePage> {
    await this.page.locator("xpath=(//p[@class='slds-truncate']/mark[text()='Sales'])[3]").click();
    return this;
  }

  async clickOpportunities(): Promise<OpportunityPage> {
    await this.page.locator("xpath=//span[text()='Opportunities']").click({ force: true });
    return new OpportunityPage(this.page);
  }

  async clickTasksTab(): Promise<TasksPage> {
    await this.page.locator("xpath=//span[text()='Tasks']").click({ force: true });
    return new TasksPage(this.page);
  }

  async typeSales(): Promise<HomePage> {
    const searchBox = this.page.locator("xpath=//input[@placeholder='Search apps or items...']");
    await searchBox.fill('Sales');
    await searchBox.press('Enter');
    return this;
  }

  async clickContact(): Promise<ContactPage> {
    await this.page.locator("xpath=//span[text()='Contacts']").click({ force: true });
    return new ContactPage(this.page);
  }
}