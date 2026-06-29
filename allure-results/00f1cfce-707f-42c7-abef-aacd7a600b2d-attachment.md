# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: DashboardTest/UI_Brand_Verification.spec.ts >> Login Page UI Element Visibility >> Verify Login Page UI Elements Visibility
- Location: tests/DashboardTest/UI_Brand_Verification.spec.ts:5:7

# Error details

```
Error: page.goto: Target page, context or browser has been closed
```

# Test source

```ts
  1  | import { test as baseTest, expect } from '@playwright/test';
  2  | import { LoginPage } from '../pageObjects/LoginPage';
  3  | import { signupData } from './testdata/SigupData';
  4  | 
  5  | export type LoginFixtures = {
  6  |   loginPage: LoginPage;
  7  | };
  8  | 
  9  | export const test = baseTest.extend<LoginFixtures>({
  10 |   loginPage: async ({ page }, use) => {
  11 |     const loginPage = new LoginPage(page);
> 12 |     await page.goto('https://automationexercise.com/login');
     |                ^ Error: page.goto: Target page, context or browser has been closed
  13 |     await loginPage.fillLoginEmail(signupData.validUser.email);
  14 |     await loginPage.fillLoginPassword(signupData.validUser.password);
  15 |     await loginPage.clickLoginButton();
  16 |     await use(loginPage);
  17 |   },
  18 | });
  19 | 
  20 | export { expect };
  21 | 
```