# Playwright Learning Project

End-to-end test automation project built with Playwright, TypeScript, Page
Objects, custom fixtures, reusable authentication, environment variables, and
quality checks.

The application under test is [SauceDemo](https://www.saucedemo.com/).

## Requirements

- Node.js 24
- npm
- Git

## Installation

Install the project dependencies:

```bash
npm ci
```

Install Chromium for Playwright:

```bash
npx playwright install chromium
```

Create the local environment file:

```bash
cp .env.example .env
```

The `.env` file is local and must not be committed.

## Project structure

```text
.
├── config/                 # Environment loading and validation
├── components/             # Reusable UI components shared by pages
├── data/                   # Stable test data
├── fixtures/               # Custom Playwright fixtures
├── pages/                  # Page Objects
├── playwright/.auth/       # Generated authentication state
├── tests/                  # Test scenarios and authentication setup
├── playwright.config.ts    # Playwright configuration
├── eslint.config.mjs       # ESLint configuration
└── tsconfig.json           # TypeScript configuration
```

## Architecture

- Test files describe behavior and contain assertions.
- Page Objects contain locators and user actions.
- Component Objects model reusable interface areas shared across pages.
- Custom fixtures provide Page Objects to each test.
- Test data is stored separately from test behavior.
- `auth.setup.ts` creates an authenticated `storageState` for protected tests.
- Login tests override `storageState` with an empty browser session.

## Running tests

Run all configured browsers:

```bash
npm test
```

Run Chromium:

```bash
npm run test:chromium
```

Run the smoke suite:

```bash
npm run test:smoke
```

Run the regression suite:

```bash
npm run test:regression
```

Run with a visible browser:

```bash
npm run test:headed
```

Open UI Mode:

```bash
npm run test:ui
```

Debug tests:

```bash
npm run test:debug
```

Open the latest HTML report:

```bash
npm run report
```

## Code quality

Run TypeScript, ESLint, and Prettier checks together:

```bash
npm run quality
```

Individual commands:

```bash
npm run typecheck
npm run lint
npm run lint:fix
npm run format
npm run format:check
```

## Test tags

- `@smoke`: critical login and purchase journeys.
- `@regression`: the complete functional suite.

Tags use Playwright's native test metadata and can be filtered with `--grep`.

## Continuous integration

The GitHub Actions workflow runs on pushes and pull requests to `main` or
`master`:

1. Install dependencies with `npm ci`.
2. Run TypeScript, ESLint, and Prettier checks.
3. Install Chromium and its Linux dependencies.
4. Run the regression suite.
5. Upload the HTML report as an artifact.

Before running CI, create this GitHub repository secret:

```text
SAUCE_PASSWORD=secret_sauce
```

The SauceDemo password is public, but using a GitHub secret demonstrates how
real project credentials should be handled.
