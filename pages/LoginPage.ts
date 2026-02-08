import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly signInLink: Locator;
  readonly searchBox: Locator;
  readonly logo: Locator;

  constructor(page: Page) {
    this.page = page;
    this.signInLink = page.getByRole('link', { name: /sign in/i });
    this.searchBox = page.getByRole('searchbox');
    this.logo = page.getByRole('img', { name: /mitre 10/i });
  }

  async goto() {
    await this.page.goto('https://b2c-sit.cc.mitre10.co.nz/', { waitUntil: 'domcontentloaded' });
  }

  async verifyTitle() {
    await expect(this.page).toHaveTitle(/Mitre 10/);
  }

  async verifySignInVisible() {
    await expect(this.signInLink).toBeVisible();
  }

  async verifyPageLoaded() {
    const response = await this.page.goto('https://b2c-sit.cc.mitre10.co.nz/', { waitUntil: 'domcontentloaded' });
    expect(response?.status()).toBe(200);
  }

  async verifySearchBox() {
    await expect(this.searchBox).toBeVisible();
  }

  async verifyLogo() {
    await expect(this.logo).toBeVisible();
  }
}
