import test, { Locator, Page } from "@playwright/test";
import { PageLoadUtility } from "../utils/pageLoadUtility";

export class CartPage {
    page: Page;
    pageLoadUtil: PageLoadUtility;
    cartPageHeader: Locator;
    tableElement: Locator;
    CheckoutButton: Locator;
    EmptyCartText: Locator;
    constructor(page: Page) {
        this.page = page;
        this.pageLoadUtil=new PageLoadUtility(page);
        this.cartPageHeader = page.locator("li:has-text('Shopping Cart')");
        this.tableElement = page.locator('table#cart_info_table tbody tr td.cart_description h4 a');
        this.CheckoutButton = page.locator("a:has-text('Proceed To Checkout')");
        this.EmptyCartText=page.locator("#cart_info span p b")
    }

    async verifyCartPageHeader() {
        await this.pageLoadUtil.waitForElementWithRetry("li:has-text('Shopping Cart')");
        return await this.cartPageHeader.isVisible();
    }
    async getTableElements() : Promise<string[]> {
        return await this.tableElement.allTextContents();
    }
    async clickOnCheckoutButton() {
        await this.CheckoutButton.click();
    }
    async verifyEmptyCartText(){
        const EmptyCartText=await this.EmptyCartText.textContent();
        test.expect(EmptyCartText).toEqual('Cart is empty!');
        console.log("Hi i am Here");
    }
}