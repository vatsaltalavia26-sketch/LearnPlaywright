# LearnPlaywright

Playwright examples and UI tests written in TypeScript. Tests are grouped by topic under `tests/`.

## Project structure

```text
Learn_Playwright/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── tests/
│   ├── 01_Playwright_Basic/
│   │   ├── 01_example.spec.ts
│   │   ├── 02_multiple_context.ts
│   │   ├── 03_normal_pw.ts
│   │   └── 04_tta-verify.spec.ts
│   ├── 02_Test_Annotations/
│   │   ├── 06_TTA_Annotations.spec.ts
│   │   └── 07_TTA_Describe.spec.ts
│   ├── 03_Playwright_Codegen/
│   │   └── 05_TTA_Cart_Codegen.spec.ts
│   ├── 04_BCP_Browser_BrowserContext_Page/
│   │   ├── 08_BCP_Example.spec.ts
│   │   └── 09_TC_TTA_Cart_FullHD_iPhone.spec.ts
│   ├── 05_Locator_Commands/
│   │   ├── 10_TC_Navigation.spec.ts
│   │   ├── 11_Project_VWO.spec.ts
│   │   ├── 12_Project2_VWO_Freetrial.spec.ts
│   │   ├── Task.spec.ts
│   │   ├── Task1_Cura.spec.ts
│   │   └── xpath_practice.png
│   └── 06_Playwright_Locators/
│       ├── 13_PW_Locators_Wingify.spec.ts
│       ├── 14_PW_Locators_CURA.spec.ts
│       └── 15_TTA_Cart.login.spec.ts
├── utils/
│   └── CustomReporter.ts
├── gitignore.txt
├── package-lock.json
├── package.json
├── playwright.config.ts
└── README.md
```

Generated output directories such as `node_modules/`, `test-results/`, `playwright-report/`, `allure-results/`, `allure-report/`, `reports/`, and `tta-report/` are created locally and are not part of the source tree above.

## Setup

```powershell
npm install
npx playwright install chromium
```

## Run tests

```powershell
npx playwright test
npx playwright test --grep "verify Cura Health Service"
npx playwright test tests/Tasks/Task_11_Dec.spec.ts
npx playwright test --headed
npx playwright test --ui
npx playwright test --debug
```

Tests visit external sites, so results can depend on network availability and those sites. Some examples use Playwright annotations to skip tests, mark expected failures, or flag work in progress.

## BrowserStack demo workflow

`tests/Tasks/Task_11_Dec.spec.ts` demonstrates a complete shopping flow:

- Sign in with a demo user
- Select an iPhone product
- Add it to the cart and continue to checkout
- Enter a shipping address
- Submit the order and verify the success confirmation

## Reports

The Playwright configuration enables the built-in HTML reporter, the TTA custom reporter, and the Allure reporter. Screenshots and videos are enabled in the Playwright `use` settings.

- **TTA custom report:** generated at `tta-report/report_<timestamp>.html`; open the latest report with `Start-Process .\tta-report\index.html` in PowerShell.
- **Playwright HTML report:** generated in `playwright-report/`; open it with `npx playwright show-report`.
- **Allure report:** after running tests, generate and open it with:

  ```powershell
  npm run allure:generate
  npm run allure:open
  ```

## Browser, context, and page

```text
Browser
└── BrowserContext  (isolated session: cookies, storage, and permissions)
    └── Page        (a browser tab)
```

With `@playwright/test`, the runner provides a fresh browser context and `page` fixture for each test. With the `playwright` library, create and close the browser, context, and page yourself.

## Configuration and CI

`playwright.config.ts` sets `tests/` as the test directory, enables parallel execution, configures Chromium, and selects the HTML, TTA, and Allure reporters. CI runs with one worker and retries failed tests twice. The GitHub Actions workflow in `.github/workflows/playwright.yml` runs tests on pushes and pull requests targeting `main` or `master`, then uploads the Playwright HTML report.
