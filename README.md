# UI Playwright Tests — SauceDemo

## Overview
This repository contains a small Playwright test framework for the SauceDemo demo application (https://www.saucedemo.com/).  
It focuses on the following features:
- **Login** (happy path + invalid login, also validates logout button in side menu)  
- **Add to cart** (add single product and verify cart contents)  
- **Remove from cart** (remove an item and assert the cart is empty)  

The goal is to demonstrate E2E UI automation with a maintainable structure and clear architecture choices.

## How to run
1. Install dependencies:
```bash
npm install
npx playwright install
```
2. Run tests:
```bash
npm test
```
3. View HTML report:
```bash
npm run test:report
```

## Architecture choices
- **Playwright Test Runner**: chosen for stable E2E testing, built-in fixtures, and integrated API support.  
- **TypeScript**: provides type-safety and better DX when tests grow.  
- **Project layout**:
  - `tests/` — contains test files grouped by feature.  
  - `tests/pages/` — Page Object Model (POM) classes to encapsulate page interactions.  
  - `playwright.config.ts` — central configuration for browsers, timeouts, and reporters.  
- **POM**: keeps tests readable and reusable (LoginPage, InventoryPage, CartPage).  
- **Selectors**: prefer `data-test` attributes present on the site; fallback to stable CSS selectors where needed.  

## Tests implemented
- `tests/login.spec.ts`:  
  - Successful login with valid credentials (also checks Logout button is visible).  
  - Unsuccessful login with invalid credentials shows error.  
- `tests/cart.spec.ts`:  
  - Add single item to cart and verify cart count and item presence.  
  - Remove item from cart and verify cart is empty.  

## Notes & next steps
- Add CI pipeline (GitHub Actions) to run tests on push.  
- Expand tests (checkout flow, sorting, multiple products).  
- Add test data management and visual regression if needed.  
