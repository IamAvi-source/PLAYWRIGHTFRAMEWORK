import { test } from '@playwright/test';
import { HomeCarouselPage } from '../pages/HomeCarouselPage';
import urls from '../data/urls.json';

test('Verify carousel functionality',{ tag: ['@regression', '@23111']}, async ({ page }) => {
    test.setTimeout(240000);
        const homeCarouselPage = new HomeCarouselPage(page);

        await homeCarouselPage.openPage(urls.autozone.br.qa2);
        await homeCarouselPage.verifyMinimumCards(8);
        await homeCarouselPage.moveCarouselAndVerifyMovement();
        await homeCarouselPage.captureCarouselScreenshot('homepage-carousel.png', { soft: true });
    });