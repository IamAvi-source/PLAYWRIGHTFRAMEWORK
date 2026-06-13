import { test } from '@playwright/test';
import { HomeCarouselPage } from '../pages/HomeCarouselPage';
import urls from '../data/urls.json';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';

test('Verify the Site wide promo is displayed with same message ', 
  
  { tag: ['@regression', '@29776'] } , async ({ page }) => {
    test.setTimeout(240000);
  const homeCarouselPage = new HomeCarouselPage(page); 
  const productDetailsPage = new ProductDetailsPage(page);

  await homeCarouselPage.openPage(urls.autozone.us.qa1);
  await productDetailsPage.openBatteriesSection();
  await productDetailsPage.expectSiteWidePromoVisible();
  await productDetailsPage.captureHeaderPromoScreenshot('Batteries_Site_Wide_Promo.png', { soft: true });
  await productDetailsPage.openEngineOilSection();
  await productDetailsPage.expectSiteWidePromoVisible();
  await productDetailsPage.captureHeaderPromoScreenshot('Engine_Oil_Site_Wide_Promo.png', { soft: true });
  await productDetailsPage.openBatteriesSection();
  await productDetailsPage.expectSiteWidePromoVisible();
  await productDetailsPage.captureHeaderPromoScreenshot('Batteries_Site_Wide_Promo.png', { soft: true });

}); 