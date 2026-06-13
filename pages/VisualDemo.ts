import { expect, type Page } from '@playwright/test';
import { expectVisibleAndScreenshot } from '../utils/visualAssertionUtils';

type VisualOptions = {
  screenshotOptions?: Record<string, unknown>;
  [key: string]: unknown;
};



export class VisualDemo {
  private readonly page: Page;
  private readonly mainNavMenu: string;
  private readonly bookNowButton: string;
  private readonly makeInput: string;
  private readonly modelInput: string;
  private readonly engineInput: string;
  private readonly ymmePopupBox: string;
  private readonly makeArrowDownButton: string;

  constructor(page: Page) {
    this.page = page;
    this.mainNavMenu = "//a[@class='logo']";
    this.bookNowButton = "//button[contains(@class,'book-call-btn')]";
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

  async captureScreenshotMainNav(): Promise<void> {
    await this.page.locator(this.mainNavMenu).scrollIntoViewIfNeeded();
    await expectVisibleAndScreenshot(this.page.locator(this.mainNavMenu), 'main-nav-menu.png', { soft: true });
  }
  async captureScreenshotOfBookNowButton(): Promise<void> {
    const bookNowButton = this.page.locator(this.bookNowButton);
    await bookNowButton.scrollIntoViewIfNeeded();
    await expectVisibleAndScreenshot(bookNowButton, 'book-now-button.png', {
      soft: true,
      screenshotOptions: {
        // Normalize color styling so color-only changes do not fail this snapshot.
        stylePath: 'tests/styles/book-now-button-visual-normalize.css',
      },
    });
    
  }
}

 