import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import testData from '../data/testData.json';
import urls from '../data/urls.json'; // <-- add this

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('LoginTest @smoke@loginModule', async ({ page }) => {
    
  const loginPage = new LoginPage(page);
  await loginPage.openPage(urls.autozone.br.qa2);
  await loginPage.validUserLogin(testData.validUser.username, testData.validUser.password);
});

test('InvalidLoginTest @regression@loginModule', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.invalidUserLogin(testData.invalidUser.username, testData.invalidUser.password);
});

test('orangeHRMLink @regression@loginModule', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.openOrangeHRMLink();
  await page.waitForTimeout(3000);
});
