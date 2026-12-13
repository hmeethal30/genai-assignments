import { Page, expect } from '@playwright/test';
import { HomePage } from './HomePage';

export class LoginPage {
  // In Selenium, username and password were inherited from ProjectSpecificMethods.
  // Here they are passed in explicitly (e.g. from env vars or test data).
  constructor(
    protected page: Page,
    private username: string,
    private password: string
  ) {}

  async enterUsername(): Promise<LoginPage> {
    // type(...) mapped to fill(), which clears the field before typing
    await this.page.locator('id=username').fill(this.username);
    return this;
  }

  async enterPassword(): Promise<LoginPage> {
    await this.page.locator('id=password').fill(this.password);
    return this;
  }

  async clickLogin(): Promise<HomePage> {
    await this.page.locator('id=Login').click();
    return new HomePage(this.page);
  }
}