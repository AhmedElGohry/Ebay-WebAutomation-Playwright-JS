const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { SearchResultsPage } = require('../pages/SearchResultsPage');
const { loadJson } = require('../utils/dataLoader');
const { Logger } = require('../utils/logger');
const config = require('../config/testConfig');

const testData = loadJson('test-data/ebaySearchData.json');

test.describe('eBay search flow with Manual transmission filter', () => {
  test('should search for mazda mx-5, validate results, log count, and apply Manual transmission filter', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchResultsPage = new SearchResultsPage(page);

    await test.step('Navigate to eBay and validate the main page', async () => {
      await homePage.open(config.baseUrl);
      await homePage.validateHomePage();
    });

    await test.step('Search for the requested term', async () => {
      await homePage.searchFor(testData.searchTerm);
    });

    await test.step('Validate search results', async () => {
      await searchResultsPage.validateSearchResults();
    });

    await test.step('Print the number of obtained search results', async () => {
      const resultsCount = await searchResultsPage.getResultsCountNumber();
      expect(Number.isInteger(resultsCount)).toBeTruthy();
      expect(resultsCount).toBeGreaterThan(0);
      Logger.resultCount(resultsCount);
    });

    await test.step('Apply Transmission -> Manual filter', async () => {
      await searchResultsPage.applyManualTransmissionFilter();
      await searchResultsPage.validateManualFilterApplied();
    });
  });
});
