# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: DashboardTest/UI_Brand_Verification.spec.ts >> Login Page UI Element Visibility >> Verify Login Page UI Elements Visibility
- Location: tests/DashboardTest/UI_Brand_Verification.spec.ts:5:7

# Error details

```
Test timeout of 30000ms exceeded while setting up "loginPage".
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://automationexercise.com/login", waiting until "load"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - generic:
          - link "Website for automation practice":
            - /url: /
            - img "Website for automation practice"
      - list [ref=e9]:
        - listitem [ref=e10]:
          - link " Home" [ref=e11] [cursor=pointer]:
            - /url: /
            - generic [ref=e12]: 
            - text: Home
        - listitem [ref=e13]:
          - link " Products" [ref=e14] [cursor=pointer]:
            - /url: /products
            - generic [ref=e15]: 
            - text: Products
        - listitem [ref=e16]:
          - link " Cart" [ref=e17] [cursor=pointer]:
            - /url: /view_cart
            - generic [ref=e18]: 
            - text: Cart
        - listitem [ref=e19]:
          - link " Signup / Login" [ref=e20] [cursor=pointer]:
            - /url: /login
            - generic [ref=e21]: 
            - text: Signup / Login
        - listitem [ref=e22]:
          - link " Test Cases" [ref=e23] [cursor=pointer]:
            - /url: /test_cases
            - generic [ref=e24]: 
            - text: Test Cases
        - listitem [ref=e25]:
          - link " API Testing" [ref=e26] [cursor=pointer]:
            - /url: /api_list
            - generic [ref=e27]: 
            - text: API Testing
        - listitem [ref=e28]:
          - link " Video Tutorials" [ref=e29] [cursor=pointer]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=e30]: 
            - text: Video Tutorials
        - listitem [ref=e31]:
          - link " Contact us" [ref=e32] [cursor=pointer]:
            - /url: /contact_us
            - generic [ref=e33]: 
            - text: Contact us
  - generic [ref=e36]:
    - generic [ref=e38]:
      - heading "Login to your account" [level=2] [ref=e39]
      - generic [ref=e40]:
        - textbox "Email Address" [ref=e41]
        - textbox "Password" [ref=e42]
        - button "Login" [ref=e43] [cursor=pointer]
    - heading "OR" [level=2] [ref=e45]
    - generic [ref=e47]:
      - heading "New User Signup!" [level=2] [ref=e48]
      - generic [ref=e49]:
        - textbox "Name" [ref=e50]
        - textbox "Email Address" [ref=e51]
        - button "Signup" [ref=e52] [cursor=pointer]
  - contentinfo [ref=e53]:
    - generic [ref=e58]:
      - heading "Subscription" [level=2] [ref=e59]
      - generic [ref=e60]:
        - textbox "Your email address" [ref=e61]
        - button "" [ref=e62] [cursor=pointer]:
          - generic [ref=e63]: 
        - paragraph [ref=e64]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e68]: Copyright © 2021 All rights reserved
  - generic:
    - insertion:
      - generic:
        - iframe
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
     |                ^ Error: page.goto: Test timeout of 30000ms exceeded.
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