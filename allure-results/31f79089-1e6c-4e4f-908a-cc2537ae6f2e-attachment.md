# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: DashboardTest/UI_Cart_Product_Added.spec.ts >> Cart Product Added >> Verify Cart Product Added
- Location: tests/DashboardTest/UI_Cart_Product_Added.spec.ts:31:9

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.textContent: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('h2[data-qa=\'order-placed\'] b')

```

# Test source

```ts
  1  | import test, { Locator, Page } from "@playwright/test";
  2  | 
  3  | export class OrderPlacedPage{
  4  |     page:Page;
  5  |     OrderPlacedheader:Locator;
  6  |     continueButton:Locator;
  7  |     constructor(page:Page)
  8  |     {
  9  |         this.page=page;
  10 |         this.OrderPlacedheader=page.locator("h2[data-qa='order-placed'] b");
  11 |         this.continueButton=page.locator("a[data-qa='continue-button']");
  12 | 
  13 |     }
  14 | 
  15 |     async verifyOrderPlacedHeaderVisible()
  16 |     {
> 17 |         const OrderHeader=await this.OrderPlacedheader.textContent();
     |                                                        ^ Error: locator.textContent: Test timeout of 30000ms exceeded.
  18 |         test.expect(OrderHeader).toEqual('Order Placed!');
  19 |     }
  20 |     async clickonContinueButton()
  21 |     {
  22 |         await this.continueButton.click();
  23 |     }
  24 | 
  25 | 
  26 | }
```