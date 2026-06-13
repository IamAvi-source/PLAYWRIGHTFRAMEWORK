import { expect, type Page } from '@playwright/test';
import { expectVisibleAndScreenshot } from '../utils/visualAssertionUtils';

export class ProductSearchPage {
  private readonly page: Page;
  private readonly searchInput: string;
  private readonly searchResultsTitle: string;
  private readonly searchResultsProductContainer: string;
  private readonly shelfProductContainer: string;
  private readonly engineOilProductImage: string;
  private readonly brakePadProductImage: string;
  private readonly addVehicleText: string;
  private readonly noReviewsText: string;
  private readonly ratingItem: string;
  private readonly engineOilReviewStarbox: string;
  private readonly brakePadReviewStarbox: string;
  private readonly pageTitle: string;
  private readonly searchResultsTitleMobile: string;

  constructor(page: Page) {
    this.page = page;

    this.searchInput = "//input[@data-testid='desktop-search-input']";
    this.searchResultsTitle = '(//div[@data-testid="search-count-info"])[1]';
    this.searchResultsProductContainer = "(//li[@data-testid='product-container'])[5]";
    this.shelfProductContainer = "(//li[@data-testid='product-container'])[1]";

    this.engineOilProductImage = "//img[@alt='STP Full Synthetic 0W-30 Motor Oil 1 Quart']";
    this.brakePadProductImage = "//img[@alt='Duralast Gold Ceramic Premium Brake Pads DG1379']";
    this.addVehicleText = 'text=Add your vehicle';
    this.noReviewsText = "//div[text()='No reviews from customers.']";
    this.ratingItem = '[data-testid="rating-item"][class*="-name"]';
    this.engineOilReviewStarbox = "(//div[@data-testid='st-accordion'])[3]";
    this.brakePadReviewStarbox = "(//div[@data-testid='st-accordion'])[3]";
    this.pageTitle = "//h1[@data-testid='at_title_first_text']";
    this.searchResultsTitleMobile = '(//div[@data-testid="search-count-info"])[2]';
  }

  async openPage(targetUrl: string): Promise<void> {
    await this.page.goto(targetUrl);
    await this.page.waitForLoadState('domcontentloaded');
  }

  private isMobileViewport(): boolean {
    const viewport = this.page.viewportSize();
    return !!viewport && viewport.width < 768;
  }

  async searchEngineOil(): Promise<void> {
    await this.page.locator(this.searchInput).fill('Engine oil');
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(9000);
    if (this.isMobileViewport()) {
      await this.page.waitForSelector(this.searchResultsTitleMobile, { timeout: 10000 });
    } else {
      await this.page.waitForSelector(this.searchResultsTitle, { timeout: 10000 });
    }
    await this.page.waitForLoadState('domcontentloaded');
  }

  async captureSearchResultsProductImage(options: Record<string, unknown> = {}): Promise<void> {
    const element = this.page.locator(this.searchResultsProductContainer);
    // await element.scrollIntoViewIfNeeded();
    if (this.isMobileViewport()) {
      await this.page.waitForTimeout(8000);
      await expectVisibleAndScreenshot(element, 'ProductImagePageMobile.png', options);
    } else {
      await expectVisibleAndScreenshot(element, 'ProductImagePage.png', options);
    }
  }

  async openEngineOilProduct(): Promise<void> {
    await this.page.locator(this.engineOilProductImage).click();
    await this.page.waitForSelector(this.addVehicleText, { timeout: 10000 });
    await this.page.waitForLoadState('domcontentloaded');
  }

  async verifyNoReviewsDisplayed(): Promise<void> {
    await this.page.waitForTimeout(2000);
    await this.page.waitForLoadState('domcontentloaded');
    const reviewBoxText = this.page.locator(this.noReviewsText);
    await this.page.waitForTimeout(2000);
    await expect(reviewBoxText).toBeVisible();
    await reviewBoxText.scrollIntoViewIfNeeded();
  }

  async verifyNoRatingStars(): Promise<void> {
    const checkedStars = this.page.locator(this.ratingItem);
    await expect(checkedStars).toHaveCount(0);
  }

  async captureEngineOilReviewStarbox(options: Record<string, unknown> = {}): Promise<void> {
    const reviewBox = this.page.locator(this.engineOilReviewStarbox);

    await this.page.waitForLoadState('domcontentloaded');
    await reviewBox.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(8000);
    if (this.isMobileViewport()) {
      await expectVisibleAndScreenshot(reviewBox, 'CustomerreviewstarboxMobile.png', options);
    } else {
      await expectVisibleAndScreenshot(reviewBox, 'Customerreviewstarbox.png', options);
    }
  }

  async searchBrakePad(): Promise<void> {
    await this.page.locator(this.searchInput).fill('brake pad');
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(9000);
    if (this.isMobileViewport()) {
      await this.page.waitForSelector(this.searchResultsTitleMobile, { timeout: 10000 });
    } else {
      await this.page.waitForSelector(this.searchResultsTitle, { timeout: 10000 });
    }
    await this.page.waitForLoadState('domcontentloaded');
  }

  async verifyBrakePadsTitle(): Promise<void> {
    if (this.isMobileViewport()) {
      await this.page.waitForSelector(this.searchResultsTitleMobile, { timeout: 10000 });
    } else {
      await this.page.waitForSelector(this.searchResultsTitle, { timeout: 10000 });
    }
    await this.page.waitForLoadState('domcontentloaded');
  }

  async captureShelfProductImage(options: Record<string, unknown> = {}): Promise<void> {
    const element = this.page.locator(this.shelfProductContainer);
    await element.scrollIntoViewIfNeeded();
    if (this.isMobileViewport()) {
      await expectVisibleAndScreenshot(element, 'ShelfProductImagePageMobile.png', options);
    } else {
      await expectVisibleAndScreenshot(element, 'ShelfProductImagePage.png', options);
    }
  }

  async openBrakePadProduct(): Promise<void> {
    await this.page.locator(this.brakePadProductImage).click();
    await this.page.waitForSelector(this.addVehicleText, { timeout: 10000 });
    await this.page.waitForLoadState('domcontentloaded');
  }

  async captureShelfReviewStarbox(options: Record<string, unknown> = {}): Promise<void> {
    const reviewBox = this.page.locator(this.brakePadReviewStarbox);

    await this.page.waitForLoadState('domcontentloaded');
    await reviewBox.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(8000);
    if (this.isMobileViewport()) {
      await expectVisibleAndScreenshot(reviewBox, 'ShelfCustomerReviewStarboxMobile.png', options);
    } else {
      await expectVisibleAndScreenshot(reviewBox, 'ShelfCustomerReviewStarbox.png', options);
    }
  }

  // Pause for manual inspection
  // async pauseForInspection() {
  //   await this.page.pause();
  // }
}
