import test, { Locator, Page } from "@playwright/test";

export class OrderPlacedPage{
    page:Page;
    OrderPlacedheader:Locator;
    continueButton:Locator;
    constructor(page:Page)
    {
        this.page=page;
        this.OrderPlacedheader=page.locator("h2[data-qa='order-placed'] b");
        this.continueButton=page.locator("a[data-qa='continue-button']");

    }

    async verifyOrderPlacedHeaderVisible()
    {
        const OrderHeader=await this.OrderPlacedheader.textContent();
        test.expect(OrderHeader).toEqual('Order Placed!');
    }
    async clickonContinueButton()
    {
        await this.continueButton.click();
    }


}