import {test,expect} from '@playwright/test';
import { LoginPage } from '../../pageObjects/LoginPage';
import { signupData } from '../testdata/SigupData';
import {DashboardPage} from '../../pageObjects/DashboardPage';
import { CartPage } from '../../pageObjects/CartPage';
import { CheckOutPage } from '../../pageObjects/CheckOutPage';
import { PlaceOrderpage } from '../../pageObjects/PlaceOrderPage';
import { cardData } from '../testdata/CardData';
import { OrderPlacedPage } from '../../pageObjects/OrderPlacedPage';
import { cardDataex } from '../testdata/CardExData'

const normalizeText = (value: string | null | undefined): string =>
    value?.replace(/\s+/g, ' ').trim() ?? '';



test.describe('Cart Product Added', () => {
    test.beforeEach(async ({ page })=>{
    const validUser = signupData.validUser;
        await page.goto('https://automationexercise.com/login');
        const loginPage = new LoginPage(page);
        const dashboardPage = new DashboardPage(page);
        const isLoginTextVisible = await loginPage.verifyLoginPage();
        test.expect(isLoginTextVisible).toBeTruthy();
        await loginPage.fillLoginEmail(validUser.email);
        await loginPage.fillLoginPassword(validUser.password);
        await loginPage.clickLoginButton();
        const homePageLinkColor = await dashboardPage.verifyHomePageLinkOrangeColor();
        test.expect(homePageLinkColor).toBe('rgb(255, 165, 0)');
    })

    test('Verify Cart Product Added', async ({ page }) => {
        console.log("CardData is"+cardDataex.validCardData.CardName);
        const validCarddata=cardData.validCartData;
        const dashboardPage = new DashboardPage(page);
         const checkOutPage = new CheckOutPage(page);
         const orderPlacedPage=new OrderPlacedPage(page);
         const placeOrder=new PlaceOrderpage(page);
        const productNames =await dashboardPage.getAllProductNames();
        console.log('Product Names:', productNames);
        await dashboardPage.clickonCartButtonByProductName('Stylish Dress');
        await page.waitForTimeout(2000);
        const cartModalText = await dashboardPage.getCartAddedModalText();
        test.expect(cartModalText).toBeTruthy();
        await dashboardPage.clickOnCartAddedModalContinueButton();
        await dashboardPage.clickOnCartPageLink();
        const cartPage = new CartPage(page);
        await cartPage.verifyCartPageHeader();
        const tableElements = await cartPage.getTableElements();
        console.log('Table Elements:', tableElements);
        test.expect(tableElements).toContain('Stylish Dress');
        await cartPage.clickOnCheckoutButton();
        await page.waitForTimeout(2000);
        const isCheckoutPageVisible = await checkOutPage.verifyCheckoutPageHeader();
        test.expect(isCheckoutPageVisible).toBeTruthy();
        const billingDetails = await checkOutPage.getBillingDetails();
        console.log('Billing Details:', billingDetails);
        const firstLastName = await checkOutPage.getFirstLastName();
        console.log('First Last Name:', firstLastName);
        test.expect(normalizeText(firstLastName)).toBe(signupData.validUser.title+'. ' +signupData.validUser.firstName+' '+signupData.validUser.lastName); 
        const address1Address2 = await checkOutPage.getAddress1Address2();
        console.log('Address1 Address2:', address1Address2);
        test.expect(normalizeText(address1Address2)).toBe(normalizeText(signupData.validUser.address));
            const cityStateZipcode = await checkOutPage.getCityStateZipcode();
            console.log('City State Zipcode:', cityStateZipcode);
            const normalizedCityStateZip = normalizeText(cityStateZipcode);
            test.expect(normalizedCityStateZip).toBe(signupData.validUser.city + ' ' + signupData.validUser.state + ' ' + signupData.validUser.zip);
            const mobileNumber = await checkOutPage.getMobileNumber();
            test.expect(normalizeText(mobileNumber)).toBe(signupData.validUser.MobileNumber);
            const checkoutElements = await checkOutPage.getAllTableElements();
            console.log('Checkout Elements:', checkoutElements);
            test.expect(checkoutElements).toEqual(tableElements);
            await checkOutPage.clickOnPlaceOrder();
            const paymentHeader=await placeOrder.verifyPaymentHeader();
            test.expect(paymentHeader).toEqual("Payment");
            await placeOrder.fillCardName(cardDataex.validCardData.CardName);
            await placeOrder.fillCardNumber(cardDataex.validCardData.CardNumber);
            await placeOrder.fillCVC(cardDataex.validCardData.CVC);
            await placeOrder.fillCardMonth(cardDataex.validCardData.ExpMonth);
            await placeOrder.fillCardYear(cardData.validCartData.ExpYear);
            await placeOrder.clickOnPayConfirmButton();
            await page.waitForTimeout(2000);
            await orderPlacedPage.verifyOrderPlacedHeaderVisible();
            await orderPlacedPage.clickonContinueButton();
            await page.waitForTimeout(2000);
            await dashboardPage.verifyHomePageLinkOrangeColor();
            await dashboardPage.clickOnCartPageLink();
            await cartPage.verifyCartPageHeader();
            await cartPage.verifyEmptyCartText();

        
    });
});
