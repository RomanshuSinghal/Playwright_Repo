import { Locator, Page } from "@playwright/test";

export class LoginPage {
    page: Page;
    loginText: Locator;
    usernameInput: Locator;
    passwordInput: Locator;
    loginButton: Locator;
    loginPageLink: Locator;
    signupText: Locator;
    signupUsernameInput: Locator;
    signupEmailInput: Locator
    signupButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.loginText = page.locator("h2:has-text('Login to your account')");
        this.usernameInput = page.locator("input[data-qa='login-email']");
        this.passwordInput = page.locator("input[data-qa='login-password']");
        this.loginButton = page.locator("button[data-qa='login-button']");
        this.loginPageLink = page.locator("a[href='/login']");
        this.signupText = page.locator("h2:has-text('New User Signup!')");
        this.signupUsernameInput = page.locator("input[data-qa='signup-name']");
        this.signupEmailInput = page.locator("input[data-qa='signup-email']");
        this.signupButton = page.locator("button[data-qa='signup-button']");
        
    }

    gotoLoginPage() {
        return this.page.goto("https://automationexercise.com/login");
    }

    verifyLoginPage() {
        return this.loginText.isVisible();
    }
    usernameInputIsVisible() {
        return this.usernameInput.isVisible();
    }
    passwordInputIsVisible() {
        return this.passwordInput.isVisible();
    }
    loginButtonIsVisible() {
        return this.loginButton.isVisible();
    }
    async getLoginLinkColor(): Promise<string> {
        return await this.loginPageLink.evaluate((el: Element) =>
            getComputedStyle(el as HTMLElement).color
        );
    }
    signupTextIsVisible() {
        return this.signupText.isVisible();
    }
    signupUsernameInputIsVisible() {
        return this.signupUsernameInput.isVisible();
    }
    signupEmailInputIsVisible() {
        return this.signupEmailInput.isVisible();
    }
    signupEmailInputProvided(email: string){
            return this.signupEmailInput.fill(email);

        }
        async signupUsernameInputProvided(username: string){
                return this.signupUsernameInput.fill(username);
            }
        signupButtonIsVisible() {
            return this.signupButton.isVisible();
        }
        clickSignupButton() {
            return this.signupButton.click();
        }

        fillLoginEmail(email: string) {
            return this.usernameInput.fill(email);
        }

        fillLoginPassword(password: string) {
            return this.passwordInput.fill(password);
        }

        clickLoginButton() {
            return this.loginButton.click();
        }
                
    
}
