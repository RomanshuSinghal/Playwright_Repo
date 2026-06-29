import { test, expect } from '@playwright/test';
import { signupData } from '../testdata/SigupData';
import { LoginPage } from '../../pageObjects/LoginPage';
import { SignUpPage } from '../../pageObjects/SignUpPage';
import { AccountCreatedPage } from '../../pageObjects/AccountCreatedPage';

test.describe('Login Page UI Signup Process', () => {
    test('Verify Signup Process', async ({ page }) => {

        const validUser = signupData.validUser;
        const [day, month, year] = validUser.dob.split('/');
         const email_user=validUser.email;
         const pass_user=validUser.password;

        await page.goto('https://automationexercise.com/login');
        const loginPage = new LoginPage(page);
        const signupPage = new SignUpPage(page);
        const accountCreatedPage = new AccountCreatedPage(page);
        await loginPage.signupEmailInputProvided(email_user);
        await loginPage.signupUsernameInput.fill(validUser.username);
        await loginPage.signupButton.click();
        const isSignupTextVisible = await signupPage.signUpTextIsVisible();
        expect(isSignupTextVisible).toBeTruthy();
        await signupPage.selectSignupTitle(validUser.title);
        await signupPage.selectSignupDateOfBirth(day, month, year);
        await signupPage.fillSignupPassword(validUser.password);
        await signupPage.fillFirstName(validUser.firstName);
        await signupPage.fillLastName(validUser.lastName);
        await signupPage.fillAddress(validUser.address);
        await signupPage.selectCountry('United States');
        await signupPage.fillState(validUser.state);
        await signupPage.fillCity(validUser.city);
        await signupPage.fillZipcode(validUser.zip);
        await signupPage.fillMobileNumber(validUser.MobileNumber);
        await signupPage.clickCreateAccountButton();
        await accountCreatedPage.verifyAccountCreatedText();
        await accountCreatedPage.clickContinueButton();


    });
});