const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class SearchResultsPage extends BasePage {
  constructor(page) {
    super(page);
    this.carsContainer = page.locator('//ul[@class="srp-results srp-list clearfix"]');
    this.carsList = this.carsContainer.locator(':scope>li');
    this.manualFilterCheckbox = page.locator('//li[@name="Transmission"]//input[@aria-label="Manual"]');
  }

  async validateSearchResults() {
 
    await this.expectVisible(this.carsContainer);

    const itemCount = await this.getResultsCountNumber();
    expect(itemCount).toBeGreaterThan(0);
  }

  async getResultsCountNumber() {
    return await this.carsList.count() - 1;
  }

  async applyManualTransmissionFilter() {
    await this.page.locator('body').waitFor();
    await this.page.getByText('Transmission', { exact: true }).scrollIntoViewIfNeeded().catch(() => {});
    await this.manualFilterCheckbox.scrollIntoViewIfNeeded();
    await this.click(this.manualFilterCheckbox);
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForTimeout(2000);
  }

  async validateManualFilterApplied() {
    await expect(this.manualFilterCheckbox).toHaveAttribute('checked', '');
  }
}

module.exports = { SearchResultsPage };
