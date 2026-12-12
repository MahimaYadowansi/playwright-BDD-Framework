# Playwright BDD Framework

A UI test automation framework combining **Playwright** (browser automation) with **Cucumber** (BDD/Gherkin) and **TypeScript**.

## Stack

| Tool | Purpose |
|---|---|
| [Playwright](https://playwright.dev/) | Drives the browser (Chromium/Firefox/WebKit) |
| [@cucumber/cucumber](https://github.com/cucumber/cucumber-js) | Runs Gherkin `.feature` files and maps steps to code |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe step definitions and page objects |
| [ts-node](https://typestrong.org/ts-node/) | Lets Cucumber execute `.ts` files directly, no manual build step |
| `@types/node` | Node.js type definitions for TypeScript |

## Project structure

```
playwright-bdd-framework/
├── features/                 # Gherkin feature files (plain English scenarios)
│   └── search.feature
├── src/
│   ├── pages/                 # Page Object classes (one per page/screen)
│   │   └── google.page.ts
│   ├── steps/                 # Step definitions (map Gherkin steps to Playwright code)
│   │   └── search.steps.ts
│   └── support/
│       ├── world.ts            # Cucumber "World" — holds the browser/page per scenario
│       └── hooks.ts            # Before/After hooks — browser lifecycle
├── cucumber.js                # Cucumber configuration
├── tsconfig.json               # TypeScript compiler configuration
└── package.json
```

## Setup steps followed

These are the exact steps this project was set up with, in order:

### 1. Initialize the Node project
```bash
npm init -y
```

### 2. Install Playwright and dotenv (runtime dependencies)
```bash
npm install playwright dotenv
```

### 3. Install Cucumber, TypeScript and ts-node (dev dependencies)
```bash
npm install -D @cucumber/cucumber typescript ts-node @types/node
```
> ⚠️ **Note:** `npm install -D typescript` can pull in **TypeScript 7.x**, which is *not* compatible with `ts-node@10.9.2` (it throws `Cannot read properties of undefined (reading 'fileExists')` on startup). This project pins TypeScript to the 5.x line instead:
> ```bash
> npm install -D typescript@^5.6.0
> ```

### 4. Download the browser binaries Playwright needs
`npm install playwright` only installs the JS library — the actual browser engines are downloaded separately:
```bash
npx playwright install chromium
```
(Use `npx playwright install` with no arguments to download all three engines: Chromium, Firefox, WebKit.)

### 5. Add configuration files
- **`tsconfig.json`** — tells TypeScript/ts-node how to compile the `.ts` files (target, module system, strict mode, etc.)
- **`cucumber.js`** — tells Cucumber:
  - to load TypeScript via `ts-node/register`
  - where step definitions live (`src/steps/**/*.ts`, `src/support/**/*.ts`)
  - where feature files live (`features/**/*.feature`)
  - what report formats to produce (console progress + an HTML report in `reports/`)

### 6. Add the test script to `package.json`
```json
"scripts": {
  "test": "cucumber-js --config cucumber.js"
}
```

### 7. Write the framework scaffolding
- `src/support/world.ts` — a custom Cucumber `World` class that holds a Playwright `browser`, `context`, and `page` for each scenario.
- `src/support/hooks.ts` — lifecycle hooks:
  - `BeforeAll` launches one shared browser for the whole run
  - `Before` opens a fresh browser context + page for each scenario (test isolation)
  - `After` closes the page/context after each scenario
  - `AfterAll` closes the browser
  - Also raises Cucumber's default step timeout from 5s to 30s, since real page loads are often slower than that.
- `src/pages/google.page.ts` — a sample **Page Object** wrapping Google's search box.
- `features/search.feature` — a sample Gherkin scenario in plain English.
- `src/steps/search.steps.ts` — step definitions that implement the Gherkin steps using the page object.

## Running the tests

```bash
npm test
```

This runs all `.feature` files under `features/`, using the step definitions under `src/steps/`. An HTML report is generated at `reports/cucumber-report.html` after the run.

## Writing a new test

1. **Add a scenario** in a `.feature` file under `features/`, written in plain English (Gherkin):
   ```gherkin
   Feature: Login
     Scenario: Valid login
       Given I am on the login page
       When I log in with valid credentials
       Then I should see the dashboard
   ```
2. **Add a Page Object** under `src/pages/` for the screen you're interacting with (keeps selectors out of step definitions).
3. **Implement the steps** under `src/steps/` — each Gherkin line (`Given`/`When`/`Then`) maps to a function that uses the page object.

## Answering your question

> is `npm install -D @cucumber/cucumber typescript ts-node @types/node` added?

Yes — it has now been run and all four packages are recorded in `package.json` under `devDependencies`:
- `@cucumber/cucumber`
- `typescript` (pinned to `^5.6.0` for ts-node compatibility — see step 3 above)
- `ts-node`
- `@types/node`

The framework was then scaffolded (config files, folders, hooks, a page object, and a sample feature/step pair) and verified by running `npm test`, which passes end-to-end against a real browser.
