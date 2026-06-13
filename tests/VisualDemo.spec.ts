import { test } from '@playwright/test';
import { HomeCarouselPage } from '../pages/HomeCarouselPage';
import urls from '../data/urls.json';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import {VisualDemo} from '../pages/VisualDemo';

test('Verify main nav menu is displayed with expected placement and spacing', 
  
  { tag: ['@regression', '@VisualDemo'] } , async ({ page }) => {
    test.setTimeout(240000);
  const visualDemo = new VisualDemo(page); 
  
  await visualDemo.openPage(urls.visualDemo.LocalWebsite.url);
  await visualDemo.captureScreenshotMainNav();
  await visualDemo.captureScreenshotOfBookNowButton();

  

}); 