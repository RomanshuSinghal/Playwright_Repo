import { Locator, Page,expect } from "@playwright/test";
type BrandLocator = {
    brandName: string;
    locator: Locator;
};

export class DashboardPage {
    page: Page;
    homePageLink: Locator;
    ProductNameText: Locator;
    cartAddedModal: Locator;
    continueButton: Locator;
    cartPageLink: Locator;
    brandName:Locator;


    constructor(page: Page) {
        this.page = page;
        this.homePageLink = page.locator("a[href='/'] i[class='fa fa-home']");
        this.ProductNameText = page.locator("div[class='productinfo text-center'] p");
        this.cartAddedModal = page.locator('#cartModal .modal-body p.text-center', { hasText: 'Your product has been added to cart.' });
        this.cartPageLink = page.locator("a[href='/view_cart']");
        this.continueButton = page.locator('#cartModal button:has-text("Continue Shopping")');
        this.brandName=page.locator(".brands-name ul li");
    }

    async verifyHomePageLinkOrangeColor() {
        const color = await this.homePageLink.evaluate((el: Element) =>
            getComputedStyle(el as HTMLElement).color
        );
        return color;
    }

    async getAllProductNames(): Promise<string[]> {
        return await this.ProductNameText.allTextContents();
    }

    async getProductNameCount(): Promise<number> {
        return await this.ProductNameText.count();
    }

    async getProductNameByIndex(index: number): Promise<string | null> {
        return await this.ProductNameText.nth(index).textContent();
    }
    async clickonCartButtonByProductName(productName: string): Promise<void> {
        const productLocator = this.page.locator(`.productinfo:has-text("${productName}")`);
        const cartButton = productLocator.locator('xpath=..').locator('a:has-text("Add to cart")');
        await cartButton.first().click();
    }
    async getCartAddedModalText(): Promise<boolean | null> {
        return await this.cartAddedModal.isVisible();
    }
    async clickOnCartAddedModalContinueButton(): Promise<void> {
        await this.continueButton.click();
    }
    async clickOnCartPageLink(): Promise<void> {
        await this.cartPageLink.first().click();
    }
    async getBrandName():Promise<string[]>
    {
        const brandNames = await this.brandName.allTextContents();
        return brandNames.map((brandName) => brandName.replace(/[()\d\s]/g, ''));
    }
    async getBrandLocators(): Promise<BrandLocator[]>
    {
        const brandNames = await this.getBrandName();
        return brandNames.map((brandName, index) => ({
            brandName,
            locator: this.brandName.nth(index).locator('a'),
        }));
    }

    async clickAllBrandLocators(): Promise<void> {
        const brandLocators = await this.getBrandLocators();
        for (const brandLocator of brandLocators) {
            await brandLocator.locator.click();
            const brandHeader = await this.page.locator('.breadcrumbs ol li.active').textContent()
            
            await expect(brandHeader).toEqual(brandLocator.brandName);

        }
    }
}
