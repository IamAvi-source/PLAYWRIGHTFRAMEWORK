import { expect, type Page } from '@playwright/test';
import { expectVisibleAndScreenshot } from '../utils/visualAssertionUtils';

export class HomeCarouselPage {
  private readonly page: Page;
  private readonly scrollCardSection: string;
  private readonly scrollCards: string;
  private readonly rightArrow: string;
  private readonly pauseCarouselButton: string;

  constructor(page: Page) {
    this.page = page;
    this.scrollCardSection = '[aria-label="Horizontal Cards"]';
    this.scrollCards = 'a';
    this.rightArrow = '[aria-label="Navigate to next item"]';
    this.pauseCarouselButton = '//*[@alt="Pause"]/..';
  }

  async openPage(targetUrl: string): Promise<void> {
    await this.page.goto(targetUrl);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async verifyMinimumCards(minimumCount: number): Promise<void> {
    const cardSection = this.page.locator(this.scrollCardSection);
    await cardSection.scrollIntoViewIfNeeded();

    const cards = cardSection.locator(this.scrollCards);
    const totalCards = await cards.count();
    expect(totalCards).toBeGreaterThanOrEqual(minimumCount);
  }

  async moveCarouselAndVerifyMovement(): Promise<void> {
    const cardSection = this.page.locator(this.scrollCardSection);
    const cards = cardSection.locator(this.scrollCards);
    const rightArrowButton = this.page.locator(this.rightArrow);

    await expect(rightArrowButton).toBeVisible();

    const firstCardBefore = await cards.first().boundingBox();
    await rightArrowButton.click();
    await this.page.waitForLoadState('domcontentloaded');

    await expect
      .poll(async () => {
        const firstCardAfter = await cards.first().boundingBox();
        return firstCardAfter?.x;
      })
      .not.toBe(firstCardBefore?.x);
  }

  async captureCarouselScreenshot(snapshotName: string, options: Record<string, unknown> = {}): Promise<void> {
    await this.page.locator(this.pauseCarouselButton).click();
    await this.page.waitForTimeout(2000); // Wait for the carousel to pause and stabilize
    const cardSection = this.page.locator(this.scrollCardSection);
    await cardSection.scrollIntoViewIfNeeded();
    await expectVisibleAndScreenshot(cardSection, snapshotName, options);
  }
}
