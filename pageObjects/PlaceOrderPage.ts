import { Locator, Page } from "@playwright/test";

export class PlaceOrderpage
{
    page:Page;
    paymentHeader:Locator;
    payConfirmButton:Locator;
    nameOnCard:Locator;
    numberOnCard: Locator;
    cvc: Locator;
    monthsonCard: Locator;
    yearonCard: Locator;
    constructor(page:Page)
    {
        this.page=page;
        this.paymentHeader=page.locator(".step-one h2");
        this.payConfirmButton =page.locator("button[data-qa='pay-button']");
        this.nameOnCard=page.locator("input[data-qa='name-on-card']");
        this.numberOnCard=page.locator("input[data-qa='card-number']");
        this.cvc=page.locator("input[data-qa='cvc']");
        this.monthsonCard = page.locator("input[data-qa='expiry-month']");
        this.yearonCard=page.locator("input[data-qa='expiry-year']");

    }
    async verifyPaymentHeader():Promise<String|null>
    {
        return this.paymentHeader.textContent();
    }
    async clickOnPayConfirmButton()
    {
        this.payConfirmButton.click();
    }
    async fillCardName(name:string)
    {
        await this.nameOnCard.fill(name);
    }
        async fillCardNumber(number:string)
    {
        await this.numberOnCard.fill(number);
    }
        async fillCVC(cvc:string)
    {
        await this.cvc.fill(cvc);
    }
        async fillCardMonth(month:string)
    {
        await this.monthsonCard.fill(month);
    }
    async fillCardYear(year:string)
    {
        await this.yearonCard.fill(year);
    }
}