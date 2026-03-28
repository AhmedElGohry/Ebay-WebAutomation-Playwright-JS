const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.searchInput = page.locator('input[aria-label="Search for anything"]');
    this.searchButton = page.locator('input#gh-btn, button[type="submit"]');
    this.logo = page.locator('#gh-logo');
  }

  async open(url) {
    await this.navigate(url);
  }

  async validateHomePage() {
    await expect(this.logo).toBeVisible();
  }

  async searchFor(searchTerm) {
    await this.fill(this.searchInput, searchTerm);
    if (await this.searchButton.isVisible().catch(() => false)) {
      await this.click(this.searchButton);
    } else {
      await this.press(this.searchInput, 'Enter');
    }
    await this.page.waitForLoadState('domcontentloaded');
  }
}

module.exports = { HomePage };
