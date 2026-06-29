import {test, expect} from '@playwright/test';
import { PageLoadUtility } from '../utils/pageLoadUtility';
export class AccountCreatedPage {
    page: any;
    accountCreatedText: any;
    continueButton: any;
    pageLoadUtil:PageLoadUtility;

    constructor(page: any) {
        this.page = page;
        this.pageLoadUtil = new PageLoadUtility(page);
        this.accountCreatedText = page.locator("h2:has-text('Account Created!')");
        this.continueButton = page.locator("a[data-qa='continue-button']");
    }

    async verifyAccountCreatedText() {
        await this.pageLoadUtil.waitForElementWithRetry("h2:has-text('Account Created!')");
        return await this.accountCreatedText.isVisible();
    }

    async clickContinueButton() {
        await this.continueButton.click();
    }
}