import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Login smoke test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  await loginPage.navigate();
  await loginPage.verifyPageHealth();
});