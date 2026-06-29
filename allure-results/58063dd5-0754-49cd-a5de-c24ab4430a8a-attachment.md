# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: DashboardTest/UI_Cart_Product_Added.spec.ts >> Cart Product Added >> Verify Cart Product Added
- Location: tests/DashboardTest/UI_Cart_Product_Added.spec.ts:33:9

# Error details

```
TypeError: Cannot read properties of undefined (reading 'CardName')
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test';
  2  | import { LoginPage } from '../../pageObjects/LoginPage';
  3  | import { signupData } from '../testdata/SigupData';
  4  | import {DashboardPage} from '../../pageObjects/DashboardPage';
  5  | import { CartPage } from '../../pageObjects/CartPage';
  6  | import { CheckOutPage } from '../../pageObjects/CheckOutPage';
  7  | import { PlaceOrderpage } from '../../pageObjects/PlaceOrderPage';
  8  | import { cardData } from '../testdata/CardData';
  9  | import { OrderPlacedPage } from '../../pageObjects/OrderPlacedPage';
  10 | import { cardDataex } from '../testdata/CardExData'
  11 | 
  12 | const normalizeText = (value: string | null | undefined): string =>
  13 |     value?.replace(/\s+/g, ' ').trim() ?? '';
  14 | 
  15 | 
  16 | 
  17 | test.describe('Cart Product Added', () => {
  18 |     test.beforeEach(async ({ page })=>{
> 19 |         console.log("CardData is"+cardDataex.validCardData.CardName);
     |                                                            ^ TypeError: Cannot read properties of undefined (reading 'CardName')
  20 |     const validUser = signupData.validUser;
  21 |         await page.goto('https://automationexercise.com/login');
  22 |         const loginPage = new LoginPage(page);
  23 |         const dashboardPage = new DashboardPage(page);
  24 |         const isLoginTextVisible = await loginPage.verifyLoginPage();
  25 |         test.expect(isLoginTextVisible).toBeTruthy();
  26 |         await loginPage.fillLoginEmail(validUser.email);
  27 |         await loginPage.fillLoginPassword(validUser.password);
  28 |         await loginPage.clickLoginButton();
  29 |         const homePageLinkColor = await dashboardPage.verifyHomePageLinkOrangeColor();
  30 |         test.expect(homePageLinkColor).toBe('rgb(255, 165, 0)');
  31 |     })
  32 | 
  33 |     test('Verify Cart Product Added', async ({ page }) => {
  34 |         const validCarddata=cardData.validCartData;
  35 |         const dashboardPage = new DashboardPage(page);
  36 |          const checkOutPage = new CheckOutPage(page);
  37 |          const orderPlacedPage=new OrderPlacedPage(page);
  38 |          const placeOrder=new PlaceOrderpage(page);
  39 |         const productNames =await dashboardPage.getAllProductNames();
  40 |         console.log('Product Names:', productNames);
  41 |         await dashboardPage.clickonCartButtonByProductName('Stylish Dress');
  42 |         await page.waitForTimeout(2000);
  43 |         const cartModalText = await dashboardPage.getCartAddedModalText();
  44 |         test.expect(cartModalText).toBeTruthy();
  45 |         await dashboardPage.clickOnCartAddedModalContinueButton();
  46 |         await dashboardPage.clickOnCartPageLink();
  47 |         const cartPage = new CartPage(page);
  48 |         await cartPage.verifyCartPageHeader();
  49 |         const tableElements = await cartPage.getTableElements();
  50 |         console.log('Table Elements:', tableElements);
  51 |         test.expect(tableElements).toContain('Stylish Dress');
  52 |         await cartPage.clickOnCheckoutButton();
  53 |         await page.waitForTimeout(2000);
  54 |         const isCheckoutPageVisible = await checkOutPage.verifyCheckoutPageHeader();
  55 |         test.expect(isCheckoutPageVisible).toBeTruthy();
  56 |         const billingDetails = await checkOutPage.getBillingDetails();
  57 |         console.log('Billing Details:', billingDetails);
  58 |         const firstLastName = await checkOutPage.getFirstLastName();
  59 |         console.log('First Last Name:', firstLastName);
  60 |         test.expect(normalizeText(firstLastName)).toBe(signupData.validUser.title+'. ' +signupData.validUser.firstName+' '+signupData.validUser.lastName); 
  61 |         const address1Address2 = await checkOutPage.getAddress1Address2();
  62 |         console.log('Address1 Address2:', address1Address2);
  63 |         test.expect(normalizeText(address1Address2)).toBe(normalizeText(signupData.validUser.address));
  64 |             const cityStateZipcode = await checkOutPage.getCityStateZipcode();
  65 |             console.log('City State Zipcode:', cityStateZipcode);
  66 |             const normalizedCityStateZip = normalizeText(cityStateZipcode);
  67 |             test.expect(normalizedCityStateZip).toBe(signupData.validUser.city + ' ' + signupData.validUser.state + ' ' + signupData.validUser.zip);
  68 |             const mobileNumber = await checkOutPage.getMobileNumber();
  69 |             test.expect(normalizeText(mobileNumber)).toBe(signupData.validUser.MobileNumber);
  70 |             const checkoutElements = await checkOutPage.getAllTableElements();
  71 |             console.log('Checkout Elements:', checkoutElements);
  72 |             test.expect(checkoutElements).toEqual(tableElements);
  73 |             await checkOutPage.clickOnPlaceOrder();
  74 |             const paymentHeader=await placeOrder.verifyPaymentHeader();
  75 |             test.expect(paymentHeader).toEqual("Payment");
  76 |             await placeOrder.fillCardName(validCarddata.CardName);
  77 |             await placeOrder.fillCardNumber(validCarddata.CardNumber);
  78 |             await placeOrder.fillCVC(validCarddata.CVC);
  79 |             await placeOrder.fillCardMonth(validCarddata.ExpMonth);
  80 |             await placeOrder.fillCardYear(validCarddata.ExpYear);
  81 |             await placeOrder.clickOnPayConfirmButton();
  82 |             await page.waitForTimeout(2000);
  83 |             await orderPlacedPage.verifyOrderPlacedHeaderVisible();
  84 |             await orderPlacedPage.clickonContinueButton();
  85 |             await page.waitForTimeout(2000);
  86 |             await dashboardPage.verifyHomePageLinkOrangeColor();
  87 |             await dashboardPage.clickOnCartPageLink();
  88 |             await cartPage.verifyCartPageHeader();
  89 |             await cartPage.verifyEmptyCartText();
  90 | 
  91 |         
  92 |     });
  93 | });
  94 | 
```