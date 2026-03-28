# eBay Playwright JS Automation

## Why this stack
- **Playwright with JavaScript**: matches your requested stack and is very strong for modern browser automation.
- **Playwright Test**: native runner, built-in fixtures, assertions, retries, and reporting.
- **Playwright HTML Report**: best fit here because it is built in, easy to generate, easy to review, and adds screenshots/videos/traces integration without extra setup.
- **JSON test data**: best fit for this scenario because the data is small, readable, version-control friendly, and easy to extend without adding spreadsheet parsing complexity.

## Validation choices used in this solution
This implementation validates the flow using practical UI checks that are stable and meaningful:
1. **Main page validation**
   - validate on Ebay Logo

2. **Search results validation**
   - getting all returned results without adding any unrelated stuff to results


3. **Result count logging**
   - added logging class but not used since we have playwright html reporting tool

4. **Manual transmission filter validation**
   - clicks the `Manual` option under the transmission filter area
      - reviewing it through reviewing checkbox if it is clicked or not

## Project structure
```text
.
├── config
│   └── testConfig.js
├── pages
│   ├── BasePage.js
│   ├── HomePage.js
│   └── SearchResultsPage.js
├── test-data
│   └── ebaySearchData.json
├── tests
│   └── ebay-search.spec.js
├── utils
│   ├── dataLoader.js
│   └── logger.js
├── package.json
├── playwright.config.js
└── README.md
```

## Setup
```bash
npm install
npx playwright install chrome
```

## Run tests
```bash
npm test
```

The configuration is already set to:
- run in **headed mode**
- use **Google Chrome** only
- generate **Playwright HTML report**
- keep screenshots/videos on failure

## Open the report
```bash
npm run report
```

## Notes
- Test data is read from `test-data/ebaySearchData.json`.
- URL and framework configuration are stored in `config/testConfig.js` and `playwright.config.js`.
- Common browser actions are centralized in `BasePage.js`.
- The implementation follows the **Page Object Model**.
