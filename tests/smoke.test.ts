import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('smoke test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.verifyPageLoaded();
  await loginPage.verifyTitle();
  await loginPage.verifyLogo();
  await loginPage.verifySignInVisible();
  await loginPage.verifySearchBox();
});
