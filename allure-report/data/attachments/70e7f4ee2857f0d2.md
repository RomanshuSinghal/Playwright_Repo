# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: DashboardTest/UI_Brand_Verification.spec.ts >> Login Page UI Element Visibility >> Verify Login Page UI Elements Visibility
- Location: tests/DashboardTest/UI_Brand_Verification.spec.ts:5:7

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

Expected: "Mast&Harbour"
Received: "Mast & Harbour"
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e5]:
      - link "Website for automation practice" [ref=e8] [cursor=pointer]:
        - /url: /
        - img "Website for automation practice" [ref=e9]
      - list [ref=e12]:
        - listitem [ref=e13]:
          - link " Home" [ref=e14] [cursor=pointer]:
            - /url: /
            - generic [ref=e15]: 
            - text: Home
        - listitem [ref=e16]:
          - link " Products" [ref=e17] [cursor=pointer]:
            - /url: /products
            - generic [ref=e18]: 
            - text: Products
        - listitem [ref=e19]:
          - link " Cart" [ref=e20] [cursor=pointer]:
            - /url: /view_cart
            - generic [ref=e21]: 
            - text: Cart
        - listitem [ref=e22]:
          - link " Logout" [ref=e23] [cursor=pointer]:
            - /url: /logout
            - generic [ref=e24]: 
            - text: Logout
        - listitem [ref=e25]:
          - link " Delete Account" [ref=e26] [cursor=pointer]:
            - /url: /delete_account
            - generic [ref=e27]: 
            - text: Delete Account
        - listitem [ref=e28]:
          - link " Test Cases" [ref=e29] [cursor=pointer]:
            - /url: /test_cases
            - generic [ref=e30]: 
            - text: Test Cases
        - listitem [ref=e31]:
          - link " API Testing" [ref=e32] [cursor=pointer]:
            - /url: /api_list
            - generic [ref=e33]: 
            - text: API Testing
        - listitem [ref=e34]:
          - link " Video Tutorials" [ref=e35] [cursor=pointer]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=e36]: 
            - text: Video Tutorials
        - listitem [ref=e37]:
          - link " Contact us" [ref=e38] [cursor=pointer]:
            - /url: /contact_us
            - generic [ref=e39]: 
            - text: Contact us
        - listitem [ref=e40]:
          - generic [ref=e41]:
            - generic [ref=e42]: 
            - text: Logged in as Patty Murray
  - generic [ref=e44]:
    - list [ref=e46]:
      - listitem [ref=e47]:
        - link "Products" [ref=e48] [cursor=pointer]:
          - /url: /products
      - listitem [ref=e49]: Mast & Harbour
    - generic [ref=e50]:
      - generic [ref=e52]:
        - heading "Category" [level=2] [ref=e53]
        - generic [ref=e54]:
          - heading " Women" [level=4] [ref=e57]:
            - link " Women" [ref=e58] [cursor=pointer]:
              - /url: "#Women"
              - generic [ref=e60]: 
              - text: Women
          - heading " Men" [level=4] [ref=e63]:
            - link " Men" [ref=e64] [cursor=pointer]:
              - /url: "#Men"
              - generic [ref=e66]: 
              - text: Men
          - heading " Kids" [level=4] [ref=e69]:
            - link " Kids" [ref=e70] [cursor=pointer]:
              - /url: "#Kids"
              - generic [ref=e72]: 
              - text: Kids
        - generic [ref=e73]:
          - heading "Brands" [level=2] [ref=e74]
          - list [ref=e76]:
            - listitem [ref=e77]:
              - link "(6) Polo" [ref=e78] [cursor=pointer]:
                - /url: /brand_products/Polo
                - generic [ref=e79]: (6)
                - text: Polo
            - listitem [ref=e80]:
              - link "(5) H&M" [ref=e81] [cursor=pointer]:
                - /url: /brand_products/H&M
                - generic [ref=e82]: (5)
                - text: H&M
            - listitem [ref=e83]:
              - link "(5) Madame" [ref=e84] [cursor=pointer]:
                - /url: /brand_products/Madame
                - generic [ref=e85]: (5)
                - text: Madame
            - listitem [ref=e86]:
              - link "(3) Mast & Harbour" [ref=e87] [cursor=pointer]:
                - /url: /brand_products/Mast & Harbour
                - generic [ref=e88]: (3)
                - text: Mast & Harbour
            - listitem [ref=e89]:
              - link "(4) Babyhug" [ref=e90] [cursor=pointer]:
                - /url: /brand_products/Babyhug
                - generic [ref=e91]: (4)
                - text: Babyhug
            - listitem [ref=e92]:
              - link "(3) Allen Solly Junior" [ref=e93] [cursor=pointer]:
                - /url: /brand_products/Allen Solly Junior
                - generic [ref=e94]: (3)
                - text: Allen Solly Junior
            - listitem [ref=e95]:
              - link "(3) Kookie Kids" [ref=e96] [cursor=pointer]:
                - /url: /brand_products/Kookie Kids
                - generic [ref=e97]: (3)
                - text: Kookie Kids
            - listitem [ref=e98]:
              - link "(5) Biba" [ref=e99] [cursor=pointer]:
                - /url: /brand_products/Biba
                - generic [ref=e100]: (5)
                - text: Biba
      - generic [ref=e102]:
        - heading "Brand - Mast & Harbour Products" [level=2] [ref=e103]
        - generic [ref=e105]:
          - generic [ref=e106]:
            - generic [ref=e107]:
              - img "ecommerce website products" [ref=e108]
              - heading "Rs. 600" [level=2] [ref=e109]
              - paragraph [ref=e110]: Winter Top
              - link " Add to cart" [ref=e111] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e112]: 
                - text: Add to cart
            - generic [ref=e113]:
              - heading "Rs. 600" [level=2] [ref=e114]
              - paragraph [ref=e115]: Winter Top
              - link " Add to cart" [ref=e116] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e117]: 
                - text: Add to cart
          - list [ref=e119]:
            - listitem [ref=e120]:
              - link " View Product" [ref=e121] [cursor=pointer]:
                - /url: /product_details/5
                - generic [ref=e122]: 
                - text: View Product
        - generic [ref=e124]:
          - generic [ref=e125]:
            - generic [ref=e126]:
              - img "ecommerce website products" [ref=e127]
              - heading "Rs. 1400" [level=2] [ref=e128]
              - paragraph [ref=e129]: Lace Top For Women
              - link " Add to cart" [ref=e130] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e131]: 
                - text: Add to cart
            - generic [ref=e132]:
              - heading "Rs. 1400" [level=2] [ref=e133]
              - paragraph [ref=e134]: Lace Top For Women
              - link " Add to cart" [ref=e135] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e136]: 
                - text: Add to cart
          - list [ref=e138]:
            - listitem [ref=e139]:
              - link " View Product" [ref=e140] [cursor=pointer]:
                - /url: /product_details/42
                - generic [ref=e141]: 
                - text: View Product
        - generic [ref=e143]:
          - generic [ref=e144]:
            - generic [ref=e145]:
              - img "ecommerce website products" [ref=e146]
              - heading "Rs. 1389" [level=2] [ref=e147]
              - paragraph [ref=e148]:
                - text: GRAPHIC DESIGN MEN
                - link "T SHIRT" [ref=e149] [cursor=pointer]:
                  - /url: "#"
                  - img [ref=e150]
                  - text: T SHIRT
                - text: "- BLUE"
                - link "T-Shirts" [ref=e152] [cursor=pointer]:
                  - img [ref=e154]
                  - text: T-Shirts
              - link " Add to cart" [ref=e156] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e157]: 
                - text: Add to cart
            - generic [ref=e158]:
              - heading "Rs. 1389" [level=2] [ref=e159]
              - paragraph [ref=e160]: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - link " Add to cart" [ref=e161] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e162]: 
                - text: Add to cart
          - list [ref=e164]:
            - listitem [ref=e165]:
              - link " View Product" [ref=e166] [cursor=pointer]:
                - /url: /product_details/43
                - generic [ref=e167]: 
                - text: View Product
  - insertion [ref=e169]:
    - generic [ref=e172]:
      - heading "These are topics related to the article that might interest you" [level=2] [ref=e174]: Discover more
      - link "Fashion & Style" [ref=e175] [cursor=pointer]:
        - generic "Fashion & Style" [ref=e176]
        - img [ref=e178]
      - link "Apparel" [ref=e180] [cursor=pointer]:
        - generic "Apparel" [ref=e181]
        - img [ref=e183]
      - link "Casual Apparel" [ref=e185] [cursor=pointer]:
        - generic "Casual Apparel" [ref=e186]
        - img [ref=e188]
  - contentinfo [ref=e190]:
    - generic [ref=e195]:
      - heading "Subscription" [level=2] [ref=e196]
      - generic [ref=e197]:
        - textbox "Your email address" [ref=e198]
        - button "" [ref=e199] [cursor=pointer]:
          - generic [ref=e200]: 
        - paragraph [ref=e201]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e205]: Copyright © 2021 All rights reserved
  - text: 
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
  15 | 
  16 | 
  17 |     constructor(page: Page) {
  18 |         this.page = page;
  19 |         this.homePageLink = page.locator("a[href='/'] i[class='fa fa-home']");
  20 |         this.ProductNameText = page.locator("div[class='productinfo text-center'] p");
  21 |         this.cartAddedModal = page.locator('#cartModal .modal-body p.text-center', { hasText: 'Your product has been added to cart.' });
  22 |         this.cartPageLink = page.locator("a[href='/view_cart']");
  23 |         this.continueButton = page.locator('#cartModal button:has-text("Continue Shopping")');
  24 |         this.brandName=page.locator(".brands-name ul li");
  25 |     }
  26 | 
  27 |     async verifyHomePageLinkOrangeColor() {
  28 |         const color = await this.homePageLink.evaluate((el: Element) =>
  29 |             getComputedStyle(el as HTMLElement).color
  30 |         );
  31 |         return color;
  32 |     }
  33 | 
  34 |     async getAllProductNames(): Promise<string[]> {
  35 |         return await this.ProductNameText.allTextContents();
  36 |     }
  37 | 
  38 |     async getProductNameCount(): Promise<number> {
  39 |         return await this.ProductNameText.count();
  40 |     }
  41 | 
  42 |     async getProductNameByIndex(index: number): Promise<string | null> {
  43 |         return await this.ProductNameText.nth(index).textContent();
  44 |     }
  45 |     async clickonCartButtonByProductName(productName: string): Promise<void> {
  46 |         const productLocator = this.page.locator(`.productinfo:has-text("${productName}")`);
  47 |         const cartButton = productLocator.locator('xpath=..').locator('a:has-text("Add to cart")');
  48 |         await cartButton.first().click();
  49 |     }
  50 |     async getCartAddedModalText(): Promise<boolean | null> {
  51 |         return await this.cartAddedModal.isVisible();
  52 |     }
  53 |     async clickOnCartAddedModalContinueButton(): Promise<void> {
  54 |         await this.continueButton.click();
  55 |     }
  56 |     async clickOnCartPageLink(): Promise<void> {
  57 |         await this.cartPageLink.first().click();
  58 |     }
  59 |     async getBrandName():Promise<string[]>
  60 |     {
  61 |         const brandNames = await this.brandName.allTextContents();
  62 |         return brandNames.map((brandName) => brandName.replace(/[()\d\s]/g, ''));
  63 |     }
  64 |     async getBrandLocators(): Promise<BrandLocator[]>
  65 |     {
  66 |         const brandNames = await this.getBrandName();
  67 |         return brandNames.map((brandName, index) => ({
  68 |             brandName,
  69 |             locator: this.brandName.nth(index).locator('a'),
  70 |         }));
  71 |     }
  72 | 
  73 |     async clickAllBrandLocators(): Promise<void> {
  74 |         const brandLocators = await this.getBrandLocators();
  75 |         for (const brandLocator of brandLocators) {
  76 |             await brandLocator.locator.click();
  77 |             const brandHeader = await this.page.locator('.breadcrumbs ol li.active').textContent()
> 78 |             expect(brandHeader).toEqual(brandLocator.brandName);
     |                                 ^ Error: expect(received).toEqual(expected) // deep equality
  79 | 
  80 |         }
  81 |     }
  82 | }
  83 | 
```