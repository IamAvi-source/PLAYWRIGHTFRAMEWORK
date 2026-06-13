import { expect, type Page } from '@playwright/test';
import { expectVisibleAndScreenshot } from '../utils/visualAssertionUtils';

type VisualOptions = {
  screenshotOptions?: Record<string, unknown>;
  [key: string]: unknown;
};

type DropdownStates = {
  yearEnabled?: boolean;
  makeEnabled?: boolean;
  modelEnabled?: boolean;
  engineEnabled?: boolean;
};

export class AutozoneVehiclePage {
  private readonly page: Page;
  private readonly vehicleMenuButton: string;
  private readonly yearInput: string;
  private readonly makeInput: string;
  private readonly modelInput: string;
  private readonly engineInput: string;
  private readonly ymmePopupBox: string;
  private readonly makeArrowDownButton: string;

  constructor(page: Page) {
    this.page = page;
    this.vehicleMenuButton = "//button[@data-testid='deskTopVehicle-menu-lg']//div[@data-testid='add-vehicle-header-btn']";
    this.yearInput = '//input[@aria-label="Select the ano"]';
    this.makeInput = '//input[@aria-label="Select the marca"]';
    this.modelInput = '//input[@aria-label="Select the modelo"]';
    this.engineInput = '//input[@aria-label="Select the motor"]';
    this.ymmePopupBox = '//div[@aria-labelledby="workingOnModal"]';
    this.makeArrowDownButton = '//button[@data-testid="makeheader-arrow-down-button"]';
  }

  async openPage(targetUrl: string): Promise<void> {
    await this.page.goto(targetUrl);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async openVehicleModal(): Promise<void> {
    await this.page.click(this.vehicleMenuButton);
    // Wait for the modal inputs to be visible
    await this.page.waitForSelector(this.yearInput, { timeout: 10000 });
    await this.page.waitForSelector(this.makeInput, { timeout: 10000 });
    await this.page.waitForLoadState('domcontentloaded');
  }

  async expectPopupScreenshot(snapshotName: string, options: VisualOptions = {}): Promise<void> {
    const popup = this.page.locator(this.ymmePopupBox);
    await popup.scrollIntoViewIfNeeded();
    await expectVisibleAndScreenshot(popup, snapshotName, {
      ...options,
      screenshotOptions: {
        ...(options.screenshotOptions || {}),
        maxDiffPixelRatio: 0.1,
      },
    });
  }

  async verifyDropdownState(locator: string, enabled: boolean): Promise<void> {
    const assertion = enabled ? 'toBeEnabled' : 'toBeDisabled';
    await expect(this.page.locator(locator))[assertion]();
  }

  async verifyDropdownStates({ yearEnabled, makeEnabled, modelEnabled, engineEnabled }: DropdownStates = {}): Promise<void> {
    if (yearEnabled !== undefined) {
      await this.verifyDropdownState(this.yearInput, yearEnabled);
    }
    if (makeEnabled !== undefined) {
      await this.verifyDropdownState(this.makeInput, makeEnabled);
    }
    if (modelEnabled !== undefined) {
      await this.verifyDropdownState(this.modelInput, modelEnabled);
    }
    if (engineEnabled !== undefined) {
      await this.verifyDropdownState(this.engineInput, engineEnabled);
    }
  }

  async selectYear(year: string): Promise<void> {
    await this.page.click(this.yearInput);
    await this.page.getByText(year).click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async typeMakeValue(text: string): Promise<void> {
    await this.page.click(this.makeInput);
    await this.page.fill(this.makeInput, text);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async chooseMake(make: string): Promise<void> {
    await this.page.click(this.makeArrowDownButton);
    await this.page.getByText(make).click();
    await this.page.waitForLoadState('domcontentloaded');
  }
}
