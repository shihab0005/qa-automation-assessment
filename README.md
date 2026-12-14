# SauceDemo Automation

Playwright + TypeScript tests for saucedemo.com (add to cart and checkout).

## Setup

```bash
npm install
npx playwright install chromium
```

## Run

```bash
npm test              # run all tests (headless)
npm run test:headed   # run with the browser visible
npm run report        # open the HTML report
```

Test account: `standard_user` / `secret_sauce`
