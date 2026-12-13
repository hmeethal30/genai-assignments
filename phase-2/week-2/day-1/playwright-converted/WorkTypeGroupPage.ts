import { Page, expect } from '@playwright/test';

export class WorkTypeGroupPage {

    constructor(private readonly page: Page) {}

    async clickWorkTypeGroupTab(): Promise<this> {
        await this.page.locator("xpath=//span[contains(text(),'Work Type Groups')]/following::a[1]").click();
        return this;
    }

    async clickNewWorkTypeGroup(): Promise<this> {
        // clickUsingJs mapped to a forced click
        await this.page.locator("xpath=//span[text()='New Work Type Group']").click({ force: true });
        return this;
    }

    async enterWorkTypeGroupName(gName: string): Promise<this> {
        await this.page.locator("xpath=//input[@name='Name']").fill(gName);
        return this;
    }

    async enterWorkTypeDesc(desc: string): Promise<this> {
        await this.page.locator("xpath=//span[text()='Description']/following::textarea[1]").fill(desc);
        return this;
    }

    async selectGroupType(): Promise<this> {
        await this.page.locator("xpath=//label[text()='Group Type']").click();
        await this.page.locator("xpath=//span[text()='Capacity']").click();
        return this;
    }

    async clickWorkTypeSaveButton(): Promise<this> {
        await this.page.locator("xpath=//button[@name='SaveEdit']").click();
        return this;
    }

    async verifyWorkTypeGroups(text: string): Promise<this> {
        await expect(
            this.page.locator("xpath=//span[@class='toastMessage slds-text-heading--small forceActionsText']")
        ).toContainText(text);
        return this;
    }

    async enterWorkTypeSearchField(search: string): Promise<this> {
        const searchField = this.page.locator("xpath=//input[@placeholder='Search this list...']");
        await searchField.fill(search);
        await searchField.press('Enter');
        return this;
    }

    async clickShowActionDD(): Promise<this> {
        // pause(2000) removed: click auto-waits for the element to be actionable
        await this.page.locator("xpath=(//button[contains(@class,'slds-button slds-button_icon-border')])[1]").click();
        return this;
    }

    async clickEditLink(): Promise<this> {
        await this.page.locator("xpath=//a[@title='Edit']").click();
        return this;
    }

    async clickDeleteLink(): Promise<this> {
        await this.page.locator("xpath=//a[@title='Delete']").click();
        return this;
    }

    async confirmDelete(): Promise<this> {
        await this.page.locator("xpath=//button[@title='Delete']").click();
        return this;
    }

    async verifyDeletionSuccessMessage(message: string): Promise<this> {
        await expect(
            this.page.locator("xpath=//span[@class='toastMessage slds-text-heading--small forceActionsText']")
        ).toContainText(message);
        return this;
    }
}