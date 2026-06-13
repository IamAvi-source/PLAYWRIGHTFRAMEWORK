import { expect, type Page } from '@playwright/test';

export class LoginPage {
  private readonly page: Page;
  private readonly usernameInput: string;
  private readonly passwordInput: string;
  private readonly loginButton: string;
  private readonly verifyLogin: string;
  private readonly downArrowForLogoutLink: string;
  private readonly invalidCredentialMessage: string;
  private readonly orangeHRMLink: string;
  private readonly contactSalesButton: string;
  private readonly fullNameField: string;
  private readonly workEmailField: string;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = '[name="username"]';
    this.passwordInput = '[name="password"]';
    this.loginButton = '.oxd-button--main.orangehrm-login-button';
    this.verifyLogin = '.oxd-glass-button.orangehrm-upgrade-button';
    this.downArrowForLogoutLink = '.oxd-userdropdown-icon';
    this.invalidCredentialMessage = '.oxd-alert-content-text';
    this.orangeHRMLink = '[href="http://www.orangehrm.com"]';
    this.contactSalesButton = '//button[text()="Contact Sales"]';
    this.fullNameField = '[id="Form_getForm_FullName"]';
    this.workEmailField = '[name="email"]';
  }

  async openPage(targetUrl: string): Promise<void> {
    await this.page.goto(targetUrl);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async validUserLogin(username: string, password: string): Promise<void> {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
    await expect(this.page.locator(this.verifyLogin)).toBeVisible();
  }

  async invalidUserLogin(username: string, password: string): Promise<void> {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);

    const invalidText = await this.page.locator(this.invalidCredentialMessage).textContent();
    expect(invalidText).toContain('Invalid credentials');
  }

  async openOrangeHRMLink(): Promise<Page> {
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.page.click(this.orangeHRMLink),
    ]);

    await newPage.waitForLoadState();
    await expect(newPage.locator(this.contactSalesButton)).toBeVisible();
    await newPage.click(this.contactSalesButton);
    await newPage.fill(this.fullNameField, 'Test User');
    await newPage.close();
    await this.page.fill(this.usernameInput, 'admin');
    await expect(this.page.locator(this.usernameInput)).toHaveValue('admin');

    return newPage;
  }
}
