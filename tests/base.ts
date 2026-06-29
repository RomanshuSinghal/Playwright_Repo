import { test as baseTest, expect } from '@playwright/test';
import { LoginPage } from '../pageObjects/LoginPage';
import { signupData } from './testdata/SigupData';

export type LoginFixtures = {
  loginPage: LoginPage;
};

export const test = baseTest.extend<LoginFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await page.goto('https://automationexercise.com/login');
    await loginPage.fillLoginEmail(signupData.validUser.email);
    await loginPage.fillLoginPassword(signupData.validUser.password);
    await loginPage.clickLoginButton();
    await use(loginPage);
  },
});

export { expect };
