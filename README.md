# LearnPlaywright

Hands-on Playwright examples in TypeScript. The test files are grouped by topic under [`tests/`](tests/).

## Setup

```bash
git clone https://github.com/vatsaltalavia26-sketch/LearnPlaywright.git
cd LearnPlaywright
npm install
npx playwright install
```

## Test examples

| Folder | Topics and examples |
| --- | --- |
| [`01_Playwright_Basic`](tests/01_Playwright_Basic/) | A first browser test, multiple browser contexts, the browser-context-page lifecycle, and a basic site navigation test. |
| [`02_Test_Annotations`](tests/02_Test_Annotations/) | `test.skip`, `test.fail`, `test.fixme`, `test.slow`, and grouping tests with `test.describe`. |
| [`03_Playwright_Codegen`](tests/03_Playwright_Codegen/) | A recorded-style login flow and locator assertions. |
| [`04_BCP_Browser_BrowserContext_Page`](tests/04_BCP_Browser_BrowserContext_Page/) | Browser contexts with desktop and mobile device settings. |
| [`05_Locator_Commands`](tests/05_Locator_Commands/) | Navigation options, sign-in error handling, and free-trial form validation with consent gating. |

Most `*.spec.ts` files run with the Playwright Test runner. The basic folder also includes standalone Playwright library examples that demonstrate creating and closing browsers, contexts, and pages.

## Run tests

```bash
npx playwright test                                      # Run all discovered tests
npx playwright test tests/01_Playwright_Basic/           # Run a topic folder
npx playwright test --headed                             # Show the browser
npx playwright test --ui                                 # Open the interactive UI
npx playwright test --debug                              # Debug a test
npx playwright show-report                               # View the HTML report
npx playwright codegen https://sdet.live                # Record browser actions
```

Tests visit external sites, so their results can depend on network availability and those sites. Some examples intentionally use Playwright annotations to skip tests, mark expected failures, or flag work in progress.

## Browser, context, and page

```text
Browser
└── BrowserContext  (isolated session: cookies, storage, and permissions)
    └── Page        (a browser tab)
```

With `@playwright/test`, the runner provides a fresh browser context and `page` fixture for each test. With the `playwright` library, create and close the browser, context, and page yourself.

## Configuration and CI

[`playwright.config.ts`](playwright.config.ts) sets `tests/` as the test directory, enables parallel execution, uses the HTML reporter, and configures Chromium. CI runs with one worker and retries failed tests twice.

The [GitHub Actions workflow](.github/workflows/playwright.yml) runs the tests on pushes and pull requests targeting `main` or `master`, then uploads the HTML report.
