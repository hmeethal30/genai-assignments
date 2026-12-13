import { Page, expect } from '@playwright/test';

export class CasePage {

    private newCaseButton = "//div[@title='New']";
    private contactNameInput = "//label[text()='Contact Name']/following::input[1]";
    private newContactButton = "//span[@title='New Contact']";
    private salutationDropdown = "//label[text()='Salutation']/following::button[1]";
    private salutationOption = "//span[@title='%s']";
    private firstNameInput = "//label[text()='First Name']/following::input[1]";
    private lastNameInput = "//label[text()='Last Name']/following::input[1]";
    private saveContactButton = "(//button[@name='SaveEdit'])[2]";
    private caseOriginDropdown = "//label[text()='Case Origin']/following::button[1]";
    private caseOriginOption = "//span[@title='%s']";
    private statusDropdown = "//label[text()='Status']/following::button[1]";
    private statusOption = "//label[text()='Status']/following::button[1]/following::span[@title='%s']";
    private slaViolationDropdown = "//label[text()='SLA Violation']/following::button[1]";
    private slaViolationOption = "//label[text()='SLA Violation']/following::button[1]/following::span[text()='%s']";
    private subjectInput = "//label[text()='Subject']/following::input[1]";
    private descriptionInput = "//label[text()='Description']/following::textarea[1]";
    private saveCaseButton = "(//button[@name='SaveEdit'])[1]";
    private editCaseButton = "//button[text()='Edit']";
    private deleteCaseButton = "//button[text()='Delete']";
    private confirmDeleteButton = "//span[text()='Delete']";
    private toastMessage = "//span[@class='toastMessage slds-text-heading--small forceActionsText']";

    constructor(private page: Page) {}

    // Replaces Java's String.format for the single %s placeholder in the locator templates
    private format(template: string, value: string) {
        return template.replace('%s', () => value);
    }

    private locate(xpath: string) {
        return this.page.locator(`xpath=${xpath}`);
    }

    async clickNewCase(): Promise<CasePage> {
        await this.locate(this.newCaseButton).click();
        return this;
    }

    async clickContactName(): Promise<CasePage> {
        await this.locate(this.contactNameInput).click();
        await this.locate(this.contactNameInput).click();
        return this;
    }

    async clickNewContact(): Promise<CasePage> {
        await this.locate(this.newContactButton).click();
        return this;
    }

    async selectSalutation(salutation: string): Promise<CasePage> {
        await this.locate(this.salutationDropdown).click();
        await this.locate(this.format(this.salutationOption, salutation)).click();
        return this;
    }

    async enterFirstName(firstName: string): Promise<CasePage> {
        await this.locate(this.firstNameInput).fill(firstName);
        return this;
    }

    async enterLastName(lastName: string): Promise<CasePage> {
        await this.locate(this.lastNameInput).fill(lastName);
        return this;
    }

    async clickSave(): Promise<CasePage> {
        await this.locate(this.saveContactButton).click();
        return this;
    }

    async selectCaseOrigin(origin: string): Promise<CasePage> {
        // clickUsingJs -> forced click
        await this.locate(this.caseOriginDropdown).click({ force: true });
        await this.locate(this.format(this.caseOriginOption, origin)).click({ force: true });
        return this;
    }

    async selectStatus(status: string): Promise<CasePage> {
        await this.locate(this.statusDropdown).click();
        const statusOpt = this.locate(this.format(this.statusOption, status));
        // JS scrollIntoView + JS click -> scroll into view, then forced click
        await statusOpt.scrollIntoViewIfNeeded();
        await statusOpt.click({ force: true });
        return this;
    }

    async slaViolation(value: string): Promise<CasePage> {
        await this.locate(this.slaViolationDropdown).click();
        const slaOption = this.locate(this.format(this.slaViolationOption, value));
        await slaOption.scrollIntoViewIfNeeded();
        await slaOption.click({ force: true });
        return this;
    }

    async enterSubject(subject: string): Promise<CasePage> {
        await this.locate(this.subjectInput).fill(subject);
        return this;
    }

    async enterDescription(description: string): Promise<CasePage> {
        await this.locate(this.descriptionInput).fill(description);
        return this;
    }

    async clickSaveCase(): Promise<CasePage> {
        await this.locate(this.saveCaseButton).click();
        return this;
    }

    async clickEdit(): Promise<CasePage> {
        // verifyDisplayed -> visibility assertion
        await expect(this.locate(this.editCaseButton)).toBeVisible();
        await this.locate(this.editCaseButton).click();
        return this;
    }

    async clickDelete(): Promise<CasePage> {
        await this.locate(this.deleteCaseButton).click();
        return this;
    }

    async confirmDeletion(): Promise<CasePage> {
        await this.locate(this.confirmDeleteButton).click();
        return this;
    }

    // ----------- Verifications ------------------

    async verifyCreatedCase(text: string): Promise<CasePage> {
        await expect(this.locate(this.toastMessage)).toContainText(text);
        return this;
    }

    async verifyEditCases(text: string): Promise<CasePage> {
        await expect(this.locate(this.toastMessage)).toContainText(text);
        return this;
    }

    async verifyDeleteCases(text: string): Promise<CasePage> {
        await expect(this.locate(this.toastMessage)).toContainText(text);
        return this;
    }

    async verifyToastMessage(expectedText: string): Promise<CasePage> {
        await expect(this.locate(`//span[contains(text(),'${expectedText}')]`)).toContainText(expectedText);
        return this;
    }
}