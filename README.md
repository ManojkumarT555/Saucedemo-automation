# SauceDemo Playwright Automation

A Playwright TypeScript framework for automating the SauceDemo storefront.

## Structure

- `src/pages` - page objects and shared page behavior
- `src/fixtures` - reusable Playwright fixtures
- `src/data` - test users and checkout data
- `tests` - login, inventory, cart, and checkout tests

## Run

```powershell
npm ci
npx playwright install
npm test
```

Useful commands:

```powershell
npm run test:chromium
npm run test:headed
npm run test:debug
npm run test:report
```

Set `BASE_URL` to run against a different SauceDemo deployment.
