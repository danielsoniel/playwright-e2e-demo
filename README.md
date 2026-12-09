# Playwright E2E Test Automation Demo

End-to-end test framework for a web shop, built with **Playwright + TypeScript**.
It shows how I structure automated tests for client projects: readable, maintainable and ready for CI.

Target application: [Sauce Demo](https://www.saucedemo.com), a public practice shop made for test automation.

## What it covers

| Area | Tests |
|------|-------|
| Login | valid login, locked-out user, wrong password, required fields, protected pages |
| Catalogue | product count, sorting (name and price), names, prices and broken images |
| Cart | add / remove, badge counter, cart kept after reload, empty cart |
| Checkout | full order, totals (subtotal + tax = total), required-field validation |

Every test runs on **5 configurations**: Chrome, Firefox, Safari (WebKit), Pixel 7 and iPhone 14.

## How it is built

```
pages/        Page Object Model: one class per screen, locators in one place
fixtures/     Custom fixtures (page objects + a ready "logged in" state)
data/         Test data kept apart from test logic
tests/        Specs, organised by feature, tagged @smoke for the critical path
.github/      GitHub Actions: type check + tests on every push, HTML report as artifact
```

Practices used:

- **Page Object Model** so a UI change is fixed in one place, not in every test
- **Stable locators** (`data-test` attributes and roles), no fragile CSS chains
- **Web-first assertions** that wait automatically: no `sleep`, no flaky timing
- **Data-driven tests** for validation rules
- **Traces, screenshots and videos** kept on failure for fast debugging
- **Smoke tag** to run the critical path in about a minute

## Run it

```bash
npm install
npx playwright install
npm test                 # all browsers and devices
npm run test:smoke       # critical path only
npm run test:mobile      # Pixel 7 + iPhone 14
npm run test:headed      # watch the browser
npm run report           # open the HTML report
```

To run the same suite against another environment:

```bash
BASE_URL=https://staging.example.com npm test
```

## About me

I'm **Daniel Sowanou**, Senior QA Engineer since 2017 (manual and automated testing for banks,
government ministries, port and airport systems) and developer since 2013.
I test web and mobile apps, including apps built with AI tools, and set up automation like this
for teams that want to ship without regressions.

Available for freelance QA work on Upwork.
