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

Expected: " (6)Polo"
Received: "Polo"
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
      - listitem [ref=e49]: Polo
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
        - heading "Brand - Polo Products" [level=2] [ref=e103]
        - generic [ref=e105]:
          - generic [ref=e106]:
            - generic [ref=e107]:
              - img "ecommerce website products"
              - heading "Rs. 500" [level=2] [ref=e108]
              - paragraph [ref=e109]: Blue Top
              - link " Add to cart" [ref=e110] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e111]: 
                - text: Add to cart
            - generic [ref=e112]:
              - heading "Rs. 500" [level=2] [ref=e113]
              - paragraph [ref=e114]: Blue Top
              - link " Add to cart" [ref=e115] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e116]: 
                - text: Add to cart
          - list [ref=e118]:
            - listitem [ref=e119]:
              - link " View Product" [ref=e120] [cursor=pointer]:
                - /url: /product_details/1
                - generic [ref=e121]: 
                - text: View Product
        - generic [ref=e123]:
          - generic [ref=e124]:
            - generic [ref=e125]:
              - img "ecommerce website products"
              - heading "Rs. 700" [level=2] [ref=e126]
              - paragraph [ref=e127]: Fancy Green Top
              - link " Add to cart" [ref=e128] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e129]: 
                - text: Add to cart
            - generic [ref=e130]:
              - heading "Rs. 700" [level=2] [ref=e131]
              - paragraph [ref=e132]: Fancy Green Top
              - link " Add to cart" [ref=e133] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e134]: 
                - text: Add to cart
          - list [ref=e136]:
            - listitem [ref=e137]:
              - link " View Product" [ref=e138] [cursor=pointer]:
                - /url: /product_details/8
                - generic [ref=e139]: 
                - text: View Product
        - generic [ref=e141]:
          - generic [ref=e142]:
            - generic [ref=e143]:
              - img "ecommerce website products"
              - heading "Rs. 1000" [level=2] [ref=e144]
              - paragraph [ref=e145]: Green Side Placket Detail T-Shirt
              - link " Add to cart" [ref=e146] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e147]: 
                - text: Add to cart
            - generic [ref=e148]:
              - heading "Rs. 1000" [level=2] [ref=e149]
              - paragraph [ref=e150]: Green Side Placket Detail T-Shirt
              - link " Add to cart" [ref=e151] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e152]: 
                - text: Add to cart
          - list [ref=e154]:
            - listitem [ref=e155]:
              - link " View Product" [ref=e156] [cursor=pointer]:
                - /url: /product_details/29
                - generic [ref=e157]: 
                - text: View Product
        - generic [ref=e159]:
          - generic [ref=e160]:
            - generic [ref=e161]:
              - img "ecommerce website products"
              - heading "Rs. 1500" [level=2] [ref=e162]
              - paragraph [ref=e163]: Premium Polo T-Shirts
              - link " Add to cart" [ref=e164] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e165]: 
                - text: Add to cart
            - generic [ref=e166]:
              - heading "Rs. 1500" [level=2] [ref=e167]
              - paragraph [ref=e168]: Premium Polo T-Shirts
              - link " Add to cart" [ref=e169] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e170]: 
                - text: Add to cart
          - list [ref=e172]:
            - listitem [ref=e173]:
              - link " View Product" [ref=e174] [cursor=pointer]:
                - /url: /product_details/30
                - generic [ref=e175]: 
                - text: View Product
        - generic [ref=e177]:
          - generic [ref=e178]:
            - generic [ref=e179]:
              - img "ecommerce website products"
              - heading "Rs. 799" [level=2] [ref=e180]
              - paragraph [ref=e181]: Soft Stretch Jeans
              - link " Add to cart" [ref=e182] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e183]: 
                - text: Add to cart
            - generic [ref=e184]:
              - heading "Rs. 799" [level=2] [ref=e185]
              - paragraph [ref=e186]: Soft Stretch Jeans
              - link " Add to cart" [ref=e187] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e188]: 
                - text: Add to cart
          - list [ref=e190]:
            - listitem [ref=e191]:
              - link " View Product" [ref=e192] [cursor=pointer]:
                - /url: /product_details/33
                - generic [ref=e193]: 
                - text: View Product
        - generic [ref=e195]:
          - generic [ref=e196]:
            - generic [ref=e197]:
              - img "ecommerce website products"
              - heading "Rs. 1400" [level=2] [ref=e198]
              - paragraph [ref=e199]: Grunt Blue Slim Fit Jeans
              - link " Add to cart" [ref=e200] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e201]: 
                - text: Add to cart
            - generic [ref=e202]:
              - heading "Rs. 1400" [level=2] [ref=e203]
              - paragraph [ref=e204]: Grunt Blue Slim Fit Jeans
              - link " Add to cart" [ref=e205] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e206]: 
                - text: Add to cart
          - list [ref=e208]:
            - listitem [ref=e209]:
              - link " View Product" [ref=e210] [cursor=pointer]:
                - /url: /product_details/37
                - generic [ref=e211]: 
                - text: View Product
  - contentinfo [ref=e212]:
    - generic [ref=e217]:
      - heading "Subscription" [level=2] [ref=e218]
      - generic [ref=e219]:
        - textbox "Your email address" [ref=e220]
        - button "" [ref=e221] [cursor=pointer]:
          - generic [ref=e222]: 
        - paragraph [ref=e223]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e227]: Copyright © 2021 All rights reserved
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
  15 |     brandfullName:Locator;
  16 | 
  17 | 
  18 |     constructor(page: Page) {
  19 |         this.page = page;
  20 |         this.homePageLink = page.locator("a[href='/'] i[class='fa fa-home']");
  21 |         this.ProductNameText = page.locator("div[class='productinfo text-center'] p");
  22 |         this.cartAddedModal = page.locator('#cartModal .modal-body p.text-center', { hasText: 'Your product has been added to cart.' });
  23 |         this.cartPageLink = page.locator("a[href='/view_cart']");
  24 |         this.continueButton = page.locator('#cartModal button:has-text("Continue Shopping")');
  25 |         this.brandName=page.locator(".brands-name ul li");
  26 |         this.brandfullName=page.locator("brands-name ul li a")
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
  63 |         const brandfull = await this.brandName.allTextContents();
  64 |         return brandfull;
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
  77 |         const brandHead= await this.getBrandName();
  78 |         console.log(brandHead);
  79 |         for (const brandLocator of brandLocators) {
  80 |             await brandLocator.locator.click();
  81 |             const brandHeader = await this.page.locator('.breadcrumbs ol li.active').textContent()
  82 |             
> 83 |             expect(brandHeader).toEqual(brandLocator.brandName);
     |                                 ^ Error: expect(received).toEqual(expected) // deep equality
  84 | 
  85 |         }
  86 |     }
  87 | }
  88 | 
```