import { expect, type Page } from '@playwright/test';
import { expectVisibleAndScreenshot } from '../utils/visualAssertionUtils';

type VisualOptions = Record<string, unknown>;

export class ProductDetailsPage {
  private readonly page: Page;
  private readonly menuButton: string;
  private readonly menuButtonDesktop: string;
  private readonly bateriasSideNavItem: string;
  private readonly firstProductCard: string;
  private readonly reviewStats: string;
  private readonly reviewAccordionTrigger: string;
  private readonly noReviewsText: string;
  private readonly beFirstText: string;
  private readonly ratingStar: string;
  private readonly customerReviewsContainer: string;
  private readonly writeReviewButton: string;
  private readonly reviewFormTitle: string;
  private readonly generalRatingText: string;
  private readonly headerpromo: string;
  private readonly engineOilSideNavItem: string;
  private readonly batteriesSideNavItem: string;

  constructor(page: Page) {
    this.page = page;

    this.menuButton = 'button#menuNavBtnScroll>div>div:nth-of-type(2)';
    this.menuButtonDesktop = '#hamburgerMenuBtn';
    this.bateriasSideNavItem = 'div[data-testid="baterías-side-nav-item"]';
    this.firstProductCard = '[data-testid="product-image-container"]';
    this.reviewStats = 'div[data-testid="review-stats"]';
    this.reviewAccordionTrigger = '//*[text()="Reseñas de los clientes"]';
    this.noReviewsText = 'Aún no hay reseñas.';
    this.beFirstText = '¡Se el primero en dejar una!';
    this.ratingStar = '#field-rating-4';
    this.customerReviewsContainer = 'div#customer-reviews>div>div>div';
    this.writeReviewButton = 'text="Escribe una Reseña"';
    this.reviewFormTitle = '//*[text()="Reseña Este Producto"]';
    this.generalRatingText = 'Calificación general*';
    this.headerpromo = '#header-promo-desktop';
    this.engineOilSideNavItem = 'div[data-testid="engine-oil-side-nav-item"]';
    this.batteriesSideNavItem = 'div[data-testid="batteries-side-nav-item"]';
  }

  async openPage(targetUrl: string): Promise<void> {
    await this.page.goto(targetUrl);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async openBateriasSection(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.locator(this.menuButton).click();
    await this.page.locator(this.bateriasSideNavItem).click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async openFirstProductCard(): Promise<void> {
    await this.page.locator(this.firstProductCard).first().click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async openProductByRef(refText: string): Promise<void> {
    await this.page
      .locator('div')
      .filter({ hasText: this._escapeRegex(refText) })
      .nth(1)
      .click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async expectProductVisible(refText: string): Promise<void> {
    await expect(
      this.page
        .locator('div')
        .filter({ hasText: this._escapeRegex(refText) })
        .nth(1)
    ).toBeVisible();
  }

  async expectReviewStatsNotVisible(): Promise<void> {
    await expect(this.page.locator(this.reviewStats)).not.toBeVisible();
  }

  async expectReviewAccordionVisible(): Promise<void> {
    await expect(this.page.locator(this.reviewAccordionTrigger)).toBeVisible();
  }

  async expectNoReviewsText(): Promise<void> {
    await expect(this.page.getByText(this.noReviewsText)).toBeVisible();
    await expect(this.page.getByText(this.beFirstText)).toBeVisible();
  }

  async hoverReviewRatingStar(): Promise<void> {
    await this.page.hover(this.ratingStar);
    await this.waitFor(5000);
  }

  async captureReviewRatingsScreenshot(snapshotName: string, options: VisualOptions = {}): Promise<void> {
    const snapshotTarget = this.page.locator(this.customerReviewsContainer);
    await expectVisibleAndScreenshot(snapshotTarget, snapshotName, options);
  }

  async openWriteReview(): Promise<void> {
    await this.page.locator(this.writeReviewButton).nth(0).click();
    await this.page.waitForLoadState('domcontentloaded');
    await this.waitFor(5000);
  }

  async expectReviewFormVisible(): Promise<void> {
    await this.page.waitForTimeout(5000);
    await expect(this.page.locator(this.reviewFormTitle)).toBeVisible();
  }

  async expectGeneralRatingVisible(): Promise<void> {
    await expect(this.page.getByText(this.generalRatingText)).toBeVisible();
  }

  async waitFor(milliseconds = 5000): Promise<void> {
    await this.page.waitForTimeout(milliseconds);
  }

  _escapeRegex(text: string): RegExp {
    return new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`);
  }

  async expectSiteWidePromoVisible(): Promise<void> {
    await expect(this.page.locator(this.headerpromo)).toBeVisible();
  }

  async captureHeaderPromoScreenshot(snapshotName: string, options: VisualOptions = {}): Promise<void> {
    const snapshotTarget = this.page.locator(this.headerpromo);
    await expectVisibleAndScreenshot(snapshotTarget, snapshotName, options);
  }

  async openEngineOilSection(): Promise<void> {
    await this.page.locator(this.menuButtonDesktop).click();
    await this.page.locator(this.engineOilSideNavItem).click();
    await this.page.waitForLoadState('domcontentloaded');
    await this.waitFor(10000);
  }

  async openBatteriesSection(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.locator(this.menuButtonDesktop).click();
    await this.page.locator(this.batteriesSideNavItem).click();
    await this.page.waitForLoadState('domcontentloaded');
    await this.waitFor(10000);
  }
}