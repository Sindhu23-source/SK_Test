import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('LoginPage Class Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
  });

  test('should initialize with correct locators', async ({ page }) => {
    expect(loginPage.page).toBe(page);
    expect(loginPage.signInLink).toBeDefined();
    expect(loginPage.searchBox).toBeDefined();
    expect(loginPage.logo).toBeDefined();
    expect(loginPage.navigationMenu).toBeDefined();
  });

  test('should navigate to correct URL', async ({ page }) => {
    await loginPage.navigate();
    expect(page.url()).toContain('b2c-sit.cc.mitre10.co.nz');
  });

  test('should verify page title contains Mitre 10', async () => {
    await loginPage.navigate();
    await loginPage.verifyPageTitle();
  });

  test('should verify sign in link is visible', async () => {
    await loginPage.navigate();
    await loginPage.waitForPageLoad();
    await loginPage.verifySignInLinkVisible();
  });

  test('should verify search functionality', async () => {
    await loginPage.navigate();
    await loginPage.waitForPageLoad();
    await loginPage.verifySearchFunctionality();
  });

  test('should verify logo is present', async () => {
    await loginPage.navigate();
    await loginPage.waitForPageLoad();
    await loginPage.verifyLogoPresent();
  });

  test('should verify navigation menu is visible', async () => {
    await loginPage.navigate();
    await loginPage.waitForPageLoad();
    await loginPage.verifyNavigationMenu();
  });

  test('should verify page returns 200 status', async () => {
    await loginPage.verifyPageResponsive();
  });

  test('should wait for page to load completely', async () => {
    await loginPage.navigate();
    await loginPage.waitForPageLoad();
    // Verify network idle state is reached
    const readyState = await loginPage.page.evaluate(() => document.readyState);
    expect(readyState).toBe('complete');
  });
});