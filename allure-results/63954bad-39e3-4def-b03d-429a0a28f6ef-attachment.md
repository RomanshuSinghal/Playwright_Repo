# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: DashboardTest/UI_Brand_Verification.spec.ts >> Login Page UI Element Visibility >> Verify Login Page UI Elements Visibility
- Location: tests/DashboardTest/UI_Brand_Verification.spec.ts:5:7

# Error details

```
Error: locator.textContent: Error: strict mode violation: locator('.breadcrumbs ol li') resolved to 2 elements:
    1) <li>…</li> aka getByRole('listitem').filter({ hasText: /^Products$/ })
    2) <li class="active">Polo</li> aka locator('ol').getByText('Polo')

Call log:
  - waiting for locator('.breadcrumbs ol li')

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
      - generic [ref=e51]:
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
        - insertion [ref=e102]:
          - generic [ref=e105]:
            - heading "These are topics related to the article that might interest you" [level=2] [ref=e107]: Discover more
            - link "Allen Solly Junior" [ref=e108] [cursor=pointer]:
              - generic "Allen Solly Junior" [ref=e109]
              - img [ref=e111]
            - link "Fashion Designers & Collections" [ref=e113] [cursor=pointer]:
              - generic "Fashion Designers & Collections" [ref=e114]
              - img [ref=e116]
            - link "Kookie Kids" [ref=e118] [cursor=pointer]:
              - generic "Kookie Kids" [ref=e119]
              - img [ref=e121]
            - link "Ecommerce website subscription" [ref=e123] [cursor=pointer]:
              - generic "Ecommerce website subscription" [ref=e124]
              - img [ref=e126]
            - link "Online clothing store" [ref=e128] [cursor=pointer]:
              - generic "Online clothing store" [ref=e129]
              - img [ref=e131]
            - link "Fashion & Style" [ref=e133] [cursor=pointer]:
              - generic "Fashion & Style" [ref=e134]
              - img [ref=e136]
            - link "Madame clothing" [ref=e138] [cursor=pointer]:
              - generic "Madame clothing" [ref=e139]
              - img [ref=e141]
            - link "Polo brand apparel" [ref=e143] [cursor=pointer]:
              - generic "Polo brand apparel" [ref=e144]
              - img [ref=e146]
      - generic [ref=e149]:
        - heading "Brand - Polo Products" [level=2] [ref=e150]:
          - text: Brand -
          - link "Polo" [ref=e151] [cursor=pointer]:
            - /url: "#"
            - img [ref=e152]
            - text: Polo
          - text: Products
        - generic [ref=e155]:
          - generic [ref=e156]:
            - generic [ref=e157]:
              - img "ecommerce website products" [ref=e158]
              - heading "Rs. 500" [level=2] [ref=e159]
              - paragraph [ref=e160]: Blue Top
              - link " Add to cart" [ref=e161] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e162]: 
                - text: Add to cart
            - generic [ref=e163]:
              - heading "Rs. 500" [level=2] [ref=e164]
              - paragraph [ref=e165]: Blue Top
              - link " Add to cart" [ref=e166] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e167]: 
                - text: Add to cart
          - list [ref=e169]:
            - listitem [ref=e170]:
              - link " View Product" [ref=e171] [cursor=pointer]:
                - /url: /product_details/1
                - generic [ref=e172]: 
                - text: View Product
        - generic [ref=e174]:
          - generic [ref=e175]:
            - generic [ref=e176]:
              - img "ecommerce website products" [ref=e177]
              - heading "Rs. 700" [level=2] [ref=e178]
              - paragraph [ref=e179]: Fancy Green Top
              - link " Add to cart" [ref=e180] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e181]: 
                - text: Add to cart
            - generic [ref=e182]:
              - heading "Rs. 700" [level=2] [ref=e183]
              - paragraph [ref=e184]: Fancy Green Top
              - link " Add to cart" [ref=e185] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e186]: 
                - text: Add to cart
          - list [ref=e188]:
            - listitem [ref=e189]:
              - link " View Product" [ref=e190] [cursor=pointer]:
                - /url: /product_details/8
                - generic [ref=e191]: 
                - text: View Product
        - generic [ref=e193]:
          - generic [ref=e194]:
            - generic [ref=e195]:
              - img "ecommerce website products" [ref=e196]
              - heading "Rs. 1000" [level=2] [ref=e197]
              - paragraph [ref=e198]:
                - text: Green Side Placket Detail
                - link "T-Shirt" [ref=e199] [cursor=pointer]:
                  - /url: "#"
                  - img [ref=e200]
                  - text: T-Shirt
              - link " Add to cart" [ref=e202] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e203]: 
                - text: Add to cart
            - generic [ref=e204]:
              - heading "Rs. 1000" [level=2] [ref=e205]
              - paragraph [ref=e206]: Green Side Placket Detail T-Shirt
              - link " Add to cart" [ref=e207] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e208]: 
                - text: Add to cart
          - list [ref=e210]:
            - listitem [ref=e211]:
              - link " View Product" [ref=e212] [cursor=pointer]:
                - /url: /product_details/29
                - generic [ref=e213]: 
                - text: View Product
        - generic [ref=e215]:
          - generic [ref=e216]:
            - generic [ref=e217]:
              - img "ecommerce website products" [ref=e218]
              - heading "Rs. 1500" [level=2] [ref=e219]
              - paragraph [ref=e220]:
                - text: Premium Polo
                - link "T-Shirts" [ref=e221] [cursor=pointer]:
                  - /url: "#"
                  - img [ref=e222]
                  - text: T-Shirts
              - link " Add to cart" [ref=e224] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e225]: 
                - text: Add to cart
            - generic [ref=e226]:
              - heading "Rs. 1500" [level=2] [ref=e227]
              - paragraph [ref=e228]: Premium Polo T-Shirts
              - link " Add to cart" [ref=e229] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e230]: 
                - text: Add to cart
          - list [ref=e232]:
            - listitem [ref=e233]:
              - link " View Product" [ref=e234] [cursor=pointer]:
                - /url: /product_details/30
                - generic [ref=e235]: 
                - text: View Product
        - generic [ref=e237]:
          - generic [ref=e238]:
            - generic [ref=e239]:
              - img "ecommerce website products" [ref=e240]
              - heading "Rs. 799" [level=2] [ref=e241]
              - paragraph [ref=e242]: Soft Stretch Jeans
              - link " Add to cart" [ref=e243] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e244]: 
                - text: Add to cart
            - generic [ref=e245]:
              - heading "Rs. 799" [level=2] [ref=e246]
              - paragraph [ref=e247]: Soft Stretch Jeans
              - link " Add to cart" [ref=e248] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e249]: 
                - text: Add to cart
          - list [ref=e251]:
            - listitem [ref=e252]:
              - link " View Product" [ref=e253] [cursor=pointer]:
                - /url: /product_details/33
                - generic [ref=e254]: 
                - text: View Product
        - generic [ref=e256]:
          - generic [ref=e257]:
            - generic [ref=e258]:
              - img "ecommerce website products" [ref=e259]
              - heading "Rs. 1400" [level=2] [ref=e260]
              - paragraph [ref=e261]: Grunt Blue Slim Fit Jeans
              - link " Add to cart" [ref=e262] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e263]: 
                - text: Add to cart
            - generic [ref=e264]:
              - heading "Rs. 1400" [level=2] [ref=e265]
              - paragraph [ref=e266]: Grunt Blue Slim Fit Jeans
              - link " Add to cart" [ref=e267] [cursor=pointer]:
                - /url: javascript:void();
                - generic [ref=e268]: 
                - text: Add to cart
          - list [ref=e270]:
            - listitem [ref=e271]:
              - link " View Product" [ref=e272] [cursor=pointer]:
                - /url: /product_details/37
                - generic [ref=e273]: 
                - text: View Product
  - contentinfo [ref=e274]:
    - generic [ref=e279]:
      - heading "Subscription" [level=2] [ref=e280]
      - generic [ref=e281]:
        - textbox "Your email address" [ref=e282]
        - button "" [ref=e283] [cursor=pointer]:
          - generic [ref=e284]: 
        - paragraph [ref=e285]:
          - text: Get the most recent updates from
          - text: our site and be updated your self...
    - paragraph [ref=e289]: Copyright © 2021 All rights reserved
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
> 79 |             const brandHeader=await this.brandTitle.textContent();
     |                                                     ^ Error: locator.textContent: Error: strict mode violation: locator('.breadcrumbs ol li') resolved to 2 elements:
  80 |             expect(brandHeader).toEqual(brandLocator.brandName);
  81 | 
  82 |         }
  83 |     }
  84 | }
  85 | 
```