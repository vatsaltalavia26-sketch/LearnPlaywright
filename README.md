# LearnPlaywright

Playwright examples and UI tests written in TypeScript. The project is organized as topic-based lessons covering browser fundamentals, locators, session storage, element filtering, tables, dropdowns, and custom reporting.

## Project structure

```text
Learn_Playwright/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── docs/
│   └── images/
│       ├── browser-contexts.webp
│       ├── codex-test-shortcut.webp
│       ├── codegen-login.webp
│       ├── dropdown-controls.webp
│       ├── javascript-dialogs.webp
│       ├── nested-frames.webp
│       ├── popup-window.webp
│       ├── prompts.md
│       ├── shadow-dom.webp
│       ├── svg-controls.webp
│       ├── svg-map-paths.webp
│       ├── table-pagination.webp
│       └── viewport-emulation.webp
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
│   │   └── xpath_practice.png
│   ├── 06_Playwright_Locators/
│   │   ├── 13_PW_Locators_Wingify.spec.ts
│   │   ├── 14_PW_Locators_CURA.spec.ts
│   │   └── 15_TTA_Cart.login.spec.ts
│   ├── 07_Session_Storage/
│   │   ├── 16_TestWingifyDashboard.spec.ts
│   │   └── SessionStorage.ts
│   ├── 08_Custom_Reporter/
│   │   ├── 17_TTACart_CurtomReporter.spec.ts
│   │   └── 17_TTACart_CurtomReporter.ts
│   ├── 09_Multiple_Element_Filter/
│   │   ├── 18_ME.spec.ts
│   │   ├── 19_ME_Footer.spec.ts
│   │   └── 20_ME_Filter.spec.ts
│   ├── 10_Webtables/
│   │   ├── 21_WT.spec.ts
│   │   ├── 22_WT_PW_Filter.spec.ts
│   │   ├── 23_WT.spec.ts
│   │   ├── 24_WT_Checkbox.spec.ts
│   │   ├── 25_WT_Pagination.spec.ts
│   │   └── 26_WT_Pagination.spec.ts
│   ├── 11_Web_Select_Dropdown/
│   │   ├── 27_DropDown.spec.ts
│   │   ├── 28_L1_DropDown.spec.ts
│   │   └── 28_L2_DropDown.spec.ts
│   ├── 12_iframe_Windows/
│   │   ├── 29_Iframe.spec.ts
│   │   ├── 30_FrameSet.spec.ts
│   │   ├── 31_Nested_Iframe.spec.ts
│   │   └── 32_Windows.spec.ts
│   ├── 13_JS_Alerts/
│   │   ├── 33_Simple_AlertJS.Alerts.spec.ts
│   │   ├── 34_Confirmation_AlertJS.Alerts.spec.ts
│   │   └── 35_Prompt.AlertJS.spec.ts
│   ├── 14_SVG/
│   │   ├── 36_SVG_Basic.spec.ts
│   │   ├── 37_SVG_Advance.spec.ts
│   │   ├── 38_SVG_Advance.spec.ts
│   │   ├── 39_SVG_Map_Advance.spec.ts
│   │   └── 40_SVG_Optimized_Map_Advance.spec.ts
│   ├── 15_Shadow_DOM/
│   │   └── 41_Shadow_DOM.spec.ts
│   └── Tasks/
│       ├── Task.spec.ts
│       ├── Task1_Cura.spec.ts
│       └── Task_11_Dec.spec.ts
├── utils/
│   └── CustomReporter.ts
├── package-lock.json
├── package.json
├── playwright.config.ts
├── .gitignore
└── README.md
```

The numbered test folders follow the learning sequence. `Tasks/` contains end-to-end practice exercises, and `utils/` contains the custom reporter. Test runs also create local output such as `test-results/`, `playwright-report/`, `allure-results/`, `allure-report/`, `reports/`, and `tta-report/`; these are generated artifacts, not lesson source, and are excluded from Git.

## Learning modules

The modules below follow the same 01–13 sequence as the project structure.

### 01 - Playwright Basic

Introduces Playwright test basics, browser automation, multiple browser contexts, and direct Playwright usage.

- [01_example.spec.ts](tests/01_Playwright_Basic/01_example.spec.ts)
- [02_multiple_context.ts](tests/01_Playwright_Basic/02_multiple_context.ts)
- [03_normal_pw.ts](tests/01_Playwright_Basic/03_normal_pw.ts)
- [04_tta-verify.spec.ts](tests/01_Playwright_Basic/04_tta-verify.spec.ts)

![Browser contexts](docs/images/browser-contexts.webp)

### 02 - Test Annotations

Demonstrates Playwright test annotations, skipped tests, expected failures, conditional execution, and test suites.

- [06_TTA_Annotations.spec.ts](tests/02_Test_Annotations/06_TTA_Annotations.spec.ts)
- [07_TTA_Describe.spec.ts](tests/02_Test_Annotations/07_TTA_Describe.spec.ts)

### 03 - Playwright Codegen

Covers recording browser interactions with Playwright Codegen and converting them into automated tests.

- [05_TTA_Cart_Codegen.spec.ts](tests/03_Playwright_Codegen/05_TTA_Cart_Codegen.spec.ts)

![Creating a Playwright test with Codex](docs/images/codegen-login.webp)

![Generating tests with the Codex shortcut](docs/images/codex-test-shortcut.webp)

### 04 - Browser, BrowserContext, and Page

Explains the relationship between the browser, isolated browser contexts, pages, and viewport configuration.

- [08_BCP_Example.spec.ts](tests/04_BCP_Browser_BrowserContext_Page/08_BCP_Example.spec.ts)
- [09_TC_TTA_Cart_FullHD_iPhone.spec.ts](tests/04_BCP_Browser_BrowserContext_Page/09_TC_TTA_Cart_FullHD_iPhone.spec.ts)

![Viewport emulation](docs/images/viewport-emulation.webp)

### 05 - Locator Commands

Covers navigation, locator commands, assertions, and practical locator workflows on VWO and other demo sites.

- [10_TC_Navigation.spec.ts](tests/05_Locator_Commands/10_TC_Navigation.spec.ts)
- [11_Project_VWO.spec.ts](tests/05_Locator_Commands/11_Project_VWO.spec.ts)
- [12_Project2_VWO_Freetrial.spec.ts](tests/05_Locator_Commands/12_Project2_VWO_Freetrial.spec.ts)

### 06 - Playwright Locators

Demonstrates Playwright locator strategies for login forms, validation errors, and interactive application elements.

- [13_PW_Locators_Wingify.spec.ts](tests/06_Playwright_Locators/13_PW_Locators_Wingify.spec.ts)
- [14_PW_Locators_CURA.spec.ts](tests/06_Playwright_Locators/14_PW_Locators_CURA.spec.ts)
- [15_TTA_Cart.login.spec.ts](tests/06_Playwright_Locators/15_TTA_Cart.login.spec.ts)

### 07 - Session Storage

Uses Playwright browser storage state to bypass login and access an authenticated dashboard directly.

- [16_TestWingifyDashboard.spec.ts](tests/07_Session_Storage/16_TestWingifyDashboard.spec.ts)
- [SessionStorage.ts](tests/07_Session_Storage/SessionStorage.ts)

### 08 - Custom Reporter

Uses a custom reporter and Playwright reporting hooks to collect test status and generate reporting output.

- [17_TTACart_CurtomReporter.spec.ts](tests/08_Custom_Reporter/17_TTACart_CurtomReporter.spec.ts)
- [17_TTACart_CurtomReporter.ts](tests/08_Custom_Reporter/17_TTACart_CurtomReporter.ts)
- [CustomReporter.ts](utils/CustomReporter.ts)

### 09 - Multiple Element Filter

Finds, filters, and selects among collections of elements, including footer links and repeated UI controls.

- [18_ME.spec.ts](tests/09_Multiple_Element_Filter/18_ME.spec.ts)
- [19_ME_Footer.spec.ts](tests/09_Multiple_Element_Filter/19_ME_Footer.spec.ts)
- [20_ME_Filter.spec.ts](tests/09_Multiple_Element_Filter/20_ME_Filter.spec.ts)

### 10 - Web Tables

Covers web-table assertions, element filtering, checkboxes, and finding records across paginated table pages.

- [21_WT.spec.ts](tests/10_Webtables/21_WT.spec.ts)
- [22_WT_PW_Filter.spec.ts](tests/10_Webtables/22_WT_PW_Filter.spec.ts)
- [23_WT.spec.ts](tests/10_Webtables/23_WT.spec.ts)
- [24_WT_Checkbox.spec.ts](tests/10_Webtables/24_WT_Checkbox.spec.ts)
- [25_WT_Pagination.spec.ts](tests/10_Webtables/25_WT_Pagination.spec.ts)
- [26_WT_Pagination.spec.ts](tests/10_Webtables/26_WT_Pagination.spec.ts)

![Finding a row across table pages](docs/images/table-pagination.webp)

### 11 - Web Select Dropdown

Covers native and custom dropdown handling, option selection, and dropdown interactions.

- [27_DropDown.spec.ts](tests/11_Web_Select_Dropdown/27_DropDown.spec.ts)
- [28_L1_DropDown.spec.ts](tests/11_Web_Select_Dropdown/28_L1_DropDown.spec.ts)
- [28_L2_DropDown.spec.ts](tests/11_Web_Select_Dropdown/28_L2_DropDown.spec.ts)

![Native and custom dropdown controls](docs/images/dropdown-controls.webp)

### 12 - Iframes and Windows

Demonstrates iframe interaction, framesets, nested frames, and switching between popup windows.

- [29_Iframe.spec.ts](tests/12_iframe_Windows/29_Iframe.spec.ts)
- [30_FrameSet.spec.ts](tests/12_iframe_Windows/30_FrameSet.spec.ts)
- [31_Nested_Iframe.spec.ts](tests/12_iframe_Windows/31_Nested_Iframe.spec.ts)
- [32_Windows.spec.ts](tests/12_iframe_Windows/32_Windows.spec.ts)

| Popup windows | Nested frames |
| --- | --- |
| ![Popup window handling](docs/images/popup-window.webp) | ![Nested frame handling](docs/images/nested-frames.webp) |

### 13 - JavaScript Alerts

Handles JavaScript alerts, confirmation dialogs, and prompts by accepting or dismissing dialog events.

- [33_Simple_AlertJS.Alerts.spec.ts](tests/13_JS_Alerts/33_Simple_AlertJS.Alerts.spec.ts)
- [34_Confirmation_AlertJS.Alerts.spec.ts](tests/13_JS_Alerts/34_Confirmation_AlertJS.Alerts.spec.ts)
- [35_Prompt.AlertJS.spec.ts](tests/13_JS_Alerts/35_Prompt.AlertJS.spec.ts)

![JavaScript dialog handling](docs/images/javascript-dialogs.webp)

### 14 - SVG Controls and Maps

Interacts with SVG controls, charts, and map regions using locators, attributes, labels, and accessibility roles.

- [36_SVG_Basic.spec.ts](tests/14_SVG/36_SVG_Basic.spec.ts)
- [37_SVG_Advance.spec.ts](tests/14_SVG/37_SVG_Advance.spec.ts)
- [38_SVG_Advance.spec.ts](tests/14_SVG/38_SVG_Advance.spec.ts)
- [39_SVG_Map_Advance.spec.ts](tests/14_SVG/39_SVG_Map_Advance.spec.ts)
- [40_SVG_Optimized_Map_Advance.spec.ts](tests/14_SVG/40_SVG_Optimized_Map_Advance.spec.ts)

| SVG controls | SVG map paths |
| --- | --- |
| ![SVG controls](docs/images/svg-controls.webp) | ![SVG map paths](docs/images/svg-map-paths.webp) |

### 15 - Shadow DOM

Uses Playwright locators and test IDs to interact with fields and controls inside shadow DOM and nested shadow hosts.

- [41_Shadow_DOM.spec.ts](tests/15_Shadow_DOM/41_Shadow_DOM.spec.ts)

![Shadow DOM controls](docs/images/shadow-dom.webp)

### Tasks

End-to-end practice exercises for CURA, VWO, and a complete BrowserStack demo shopping workflow.

- [Task.spec.ts](tests/Tasks/Task.spec.ts)
- [Task1_Cura.spec.ts](tests/Tasks/Task1_Cura.spec.ts)
- [Task_11_Dec.spec.ts](tests/Tasks/Task_11_Dec.spec.ts)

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
