import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pageObjects/LoginPage';

test.describe('Login Page UI Element Visibility', () => {
  test('Verify Login Page UI Elements Visibility', async ({ page }) => {
    await page.goto('https://automationexercise.com/login');
    const loginPage = new LoginPage(page);

    const isLoginTextVisible = await loginPage.verifyLoginPage();
    expect(isLoginTextVisible).toBeTruthy();

    const isUsernameInputVisible = await loginPage.usernameInputIsVisible();
    expect(isUsernameInputVisible).toBeTruthy();

    const isPasswordInputVisible = await loginPage.passwordInputIsVisible();
    expect(isPasswordInputVisible).toBeTruthy();

    const isLoginButtonVisible = await loginPage.loginButtonIsVisible();
    expect(isLoginButtonVisible).toBeTruthy();

    // Verify the login page link color is orange
    const loginLinkColor = await loginPage.getLoginLinkColor();
    expect(loginLinkColor).toBe('rgb(255, 165, 0)');
    const isSignupTextVisible = await loginPage.signupTextIsVisible();
    expect(isSignupTextVisible).toBeTruthy();
  });
});
