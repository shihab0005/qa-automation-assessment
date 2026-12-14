# SauceDemo Automation

Playwright + TypeScript tests for saucedemo.com (add to cart and checkout).

## Setup

```bash
git clone https://github.com/shihab0005/qa-automation-assessment.git
cd qa-automation-assessment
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
