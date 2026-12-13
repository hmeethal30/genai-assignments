import { Page, expect } from '@playwright/test';

export class IndividualsPage {

	constructor(private readonly page: Page) {}

	async clickNewButton(): Promise<this> {
		await this.page.locator("xpath=//div[text()='New']").click();
		return this;
	}

	async selectSalutation(): Promise<this> {
		await this.page.locator("xpath=//span[text()='Salutation']/following::a[1]").click();
		await this.page.locator("xpath=//a[text()='Mr.']").click();
		return this;
	}

	async selectSalutationOnEdit(): Promise<this> {
		await this.page.locator("xpath=//span[text()='Salutation']/following::a[1]").click();
		await this.page.locator("xpath=(//a[text()='Mr.'])[2]").click();
		return this;
	}

	async enterFirstName(fName: string): Promise<this> {
		await this.page.locator("xpath=//span[text()='First Name']/following::input[1]").fill(fName);
		return this;
	}

	async enterLastName(lName: string): Promise<this> {
		await this.page.locator("xpath=//span[text()='Last Name']/following::input[1]").fill(lName);
		return this;
	}

	async clickSaveButton(): Promise<this> {
		await this.page.locator("xpath=(//button[@title='Save'])[2]").click();
		return this;
	}

	async verifyCreateIndividuals(text: string): Promise<this> {
		await expect(
			this.page.locator("xpath=//span[@class='toastMessage slds-text-heading--small forceActionsText']")
		).toContainText(text);
		return this;
	}

	async enterIndividualSearchField(search: string): Promise<this> {
		// typeAndEnter: fill the field, then press Enter
		const searchField = this.page.locator("xpath=//input[@placeholder='Search this list...']");
		await searchField.fill(search);
		await searchField.press('Enter');
		return this;
	}

	async clickShowActionDD(): Promise<this> {
		// pause(3000) removed: click() auto-waits for the element to be actionable
		await this.page
			.locator("xpath=(//button[contains(@class,'slds-button slds-button_icon-border')])[2]")
			.click();
		return this;
	}

	async clickDeleteLink(): Promise<this> {
		await this.page.locator("xpath=//a[@title='Delete']").click();
		return this;
	}

	async clickPoupDeleteButton(): Promise<this> {
		await this.page.locator("xpath=//span[text()='Delete']").click();
		return this;
	}

	async verifyDeleteIndividuals(text: string): Promise<this> {
		await expect(
			this.page.locator("xpath=//span[contains(@class,'toastMessage')]")
		).toContainText(text);
		return this;
	}

	async clickEditLink(): Promise<this> {
		await this.page.locator("xpath=//a[@title='Edit']").click();
		return this;
	}

	async verifyEditIndividuals(text: string): Promise<this> {
		await expect(
			this.page.locator("xpath=//span[@class='toastMessage slds-text-heading--small forceActionsText']")
		).toContainText(text);
		return this;
	}

}