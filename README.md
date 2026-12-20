# LearnPlaywright

Playwright examples and UI tests written in TypeScript. The project is organized as topic-based lessons covering browser fundamentals, locators, session storage, element filtering, tables, dropdowns, and custom reporting.

## Project structure

```text
Learn_Playwright/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── tests/
│   ├── 01_Playwright_Basic/
│   ├── 02_Test_Annotations/
│   ├── 03_Playwright_Codegen/
│   ├── 04_BCP_Browser_BrowserContext_Page/
│   ├── 05_Locator_Commands/
│   ├── 06_Playwright_Locators/
│   ├── 07_Session_Storage/
│   ├── 08_Custom_Reporter/
│   ├── 09_Multiple_Element_Filter/
│   ├── 10_Webtables/
│   ├── 11_Web_Select_Dropdown/
│   ├── 12_iframe_Windows/
│   ├── 13_JS_Alerts/
│   └── Tasks/
├── utils/
│   └── CustomReporter.ts
├── docs/
│   └── images/
├── package-lock.json
├── package.json
├── playwright.config.ts
└── README.md
```

The numbered test folders follow the learning sequence. `Tasks/` contains end-to-end practice exercises, and `utils/` contains the custom reporter. Test runs also create local output such as `test-results/`, `playwright-report/`, `allure-results/`, `allure-report/`, `reports/`, and `tta-report/`; these are generated artifacts, not lesson source, and are excluded from Git.

## What you'll practice

- Browser, context, and page fundamentals, including multiple contexts and viewport emulation
- Test annotations, code generation, locator strategies, and browser storage state
- Filtering collections of elements, selecting dropdown values, and searching paginated tables
- Working with frames, nested frames, iframe elements, and popup windows
- Handling JavaScript alerts, confirmation dialogs, and prompts
- Generating HTML, TTA custom, and Allure test reports

### Lesson illustrations

| Find a row across pages | Native and custom dropdowns |
| --- | --- |
| ![Finding a row across table pages](docs/images/table-pagination.webp) | ![Native and custom dropdown controls](docs/images/dropdown-controls.webp) |

| Popups and nested frames | JavaScript dialogs |
| --- | --- |
| ![Popup window handling](docs/images/popup-window.webp) | ![JavaScript dialog handling](docs/images/javascript-dialogs.webp) |

![Creating a Playwright test with Codex](docs/images/codex-test-shortcut.webp)

## Setup

```powershell
npm ci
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

Tests visit external sites, so results can depend on network availability and those sites. Some examples use Playwright annotations to skip tests, mark expected failures, or flag work in progress. A few tests pause for interactive inspection; use `--debug` or run the individual test when working with those examples.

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

`playwright.config.ts` sets `tests/` as the test directory, enables parallel execution, configures Chromium with a 1920 × 1080 viewport, and selects the HTML, TTA, and Allure reporters. CI runs with one worker and retries failed tests twice. The GitHub Actions workflow in `.github/workflows/playwright.yml` installs dependencies and browsers, runs the test suite on pushes and pull requests targeting `main` or `master`, then uploads the Playwright HTML report.
