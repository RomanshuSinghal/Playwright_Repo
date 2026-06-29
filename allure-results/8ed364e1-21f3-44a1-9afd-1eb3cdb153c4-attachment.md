# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: DashboardTest/UI_Brand_Verification.spec.ts >> Login Page UI Element Visibility >> Verify Login Page UI Elements Visibility
- Location: tests/DashboardTest/UI_Brand_Verification.spec.ts:5:7

# Error details

```
Error: locator.textContent: Target page, context or browser has been closed
Call log:
  - waiting for locator('.breadcrumbs ol li').nth(2)

```

# Test source

```ts
  1  | import { Locator, Page,expect } from "@playwright/test";
  2  | type BrandLocator = {
  3  |     brandName: string;
  4  |     locator: Locator;
  5  | };
  6  | 
  7  | export class DashboardPage {
  8  |     page: Page;
  9  |     homePageLink: Locator;
  10 |     ProductNameText: Locator;
  11 |     cartAddedModal: Locator;
  12 |     continueButton: Locator;
  13 |     cartPageLink: Locator;
  14 |     brandName:Locator;
  15 |     brandTitle:Locator;
  16 | 
  17 | 
  18 |     constructor(page: Page) {
  19 |         this.page = page;
  20 |         this.homePageLink = page.locator("a[href='/'] i[class='fa fa-home']");
  21 |         this.ProductNameText = page.locator("div[class='productinfo text-center'] p");
  22 |         this.cartAddedModal = page.locator('#cartModal .modal-body p.text-center', { hasText: 'Your product has been added to cart.' });
  23 |         this.cartPageLink = page.locator("a[href='/view_cart']");
  24 |         this.continueButton = page.locator('#cartModal button:has-text("Continue Shopping")');
  25 |         this.brandName=page.locator(".brands-name ul li")
  26 |         this.brandTitle=page.locator(".breadcrumbs ol li")
  27 |     }
  28 | 
  29 |     async verifyHomePageLinkOrangeColor() {
  30 |         const color = await this.homePageLink.evaluate((el: Element) =>
  31 |             getComputedStyle(el as HTMLElement).color
  32 |         );
  33 |         return color;
  34 |     }
  35 | 
  36 |     async getAllProductNames(): Promise<string[]> {
  37 |         return await this.ProductNameText.allTextContents();
  38 |     }
  39 | 
  40 |     async getProductNameCount(): Promise<number> {
  41 |         return await this.ProductNameText.count();
  42 |     }
  43 | 
  44 |     async getProductNameByIndex(index: number): Promise<string | null> {
  45 |         return await this.ProductNameText.nth(index).textContent();
  46 |     }
  47 |     async clickonCartButtonByProductName(productName: string): Promise<void> {
  48 |         const productLocator = this.page.locator(`.productinfo:has-text("${productName}")`);
  49 |         const cartButton = productLocator.locator('xpath=..').locator('a:has-text("Add to cart")');
  50 |         await cartButton.first().click();
  51 |     }
  52 |     async getCartAddedModalText(): Promise<boolean | null> {
  53 |         return await this.cartAddedModal.isVisible();
  54 |     }
  55 |     async clickOnCartAddedModalContinueButton(): Promise<void> {
  56 |         await this.continueButton.click();
  57 |     }
  58 |     async clickOnCartPageLink(): Promise<void> {
  59 |         await this.cartPageLink.first().click();
  60 |     }
  61 |     async getBrandName():Promise<string[]>
  62 |     {
  63 |         const brandNames = await this.brandName.allTextContents();
  64 |         return brandNames.map((brandName) => brandName.replace(/[()\d\s]/g, ''));
  65 |     }
  66 |     async getBrandLocators(): Promise<BrandLocator[]>
  67 |     {
  68 |         const brandNames = await this.getBrandName();
  69 |         return brandNames.map((brandName, index) => ({
  70 |             brandName,
  71 |             locator: this.brandName.nth(index).locator('a'),
  72 |         }));
  73 |     }
  74 | 
  75 |     async clickAllBrandLocators(): Promise<void> {
  76 |         const brandLocators = await this.getBrandLocators();
  77 |         for (const brandLocator of brandLocators) {
  78 |             await brandLocator.locator.click();
> 79 |             const brandHeader=await this.brandTitle.nth(2).textContent();
     |                                                            ^ Error: locator.textContent: Target page, context or browser has been closed
  80 |             expect(brandHeader).toEqual(brandLocator.brandName);
  81 | 
  82 |         }
  83 |     }
  84 | }
  85 | 
```