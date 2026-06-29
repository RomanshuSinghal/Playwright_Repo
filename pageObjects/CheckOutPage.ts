import test, { Locator, Page } from "@playwright/test";
import { PageLoadUtility } from "../utils/pageLoadUtility";

export class CheckOutPage {
    page: Page;
    pageLoadUtil: PageLoadUtility;
    checkoutPageHeader:Locator;
    billingDetails:Locator;
    firstLastName:Locator;
    Address1Address2:Locator;
    cityStateZipcode:Locator;
    mobileNumber:Locator;
    tableElement:Locator;
    placeOrder:Locator;
    constructor(page: Page) {
        this.page = page;
        this.pageLoadUtil = new PageLoadUtility(page);
        this.checkoutPageHeader = page.locator("li:has-text('Checkout')");
        this.billingDetails= page.locator("#address_delivery li");
        this.firstLastName= page.locator("#address_delivery li[class='address_firstname address_lastname']");
        this.Address1Address2= page.locator("#address_delivery li[class='address_address1 address_address2']");
        this.cityStateZipcode= page.locator("#address_delivery li[class='address_city address_state_name address_postcode']");
        this.mobileNumber=page.locator("#address_delivery li[class='address_phone']");
        this.tableElement = page.locator('#cart_items .cart_info .cart_description h4 a ');
        this.placeOrder= page.locator("a[href='/payment']");
    }

    async verifyCheckoutPageHeader() {
        await this.pageLoadUtil.waitForElementWithRetry("li:has-text('Checkout')");
        return await this.checkoutPageHeader.isVisible();
    }
    async getBillingDetails() : Promise<string[]> {
        return await this.billingDetails.allTextContents();
    }
    async getFirstLastName() : Promise<string | null> {
        return await this.firstLastName.textContent();
    }
    async getAddress1Address2() : Promise<string | null> {
        return await this.Address1Address2.nth(1).textContent();
    }
    async getCityStateZipcode() : Promise<string | null> {
        return await this.cityStateZipcode.textContent();
    }
     async getMobileNumber() : Promise<string | null> {
        return await this.mobileNumber.textContent();
    }
    async getAllTableElements(): Promise<string[]> {
        return await this.tableElement.allTextContents();
    }
    async clickOnPlaceOrder()
    {
        return await this.placeOrder.click();
    }
}