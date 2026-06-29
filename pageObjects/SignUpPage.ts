import { Locator, Page } from "@playwright/test";

export class SignUpPage {
    page: Page;
    signupText: Locator;
    signupPassword: Locator;
    genderMaleInput: Locator;
    genderFemaleInput: Locator;
    firstNameInput: Locator;
    lastNameInput: Locator;
    addressInput: Locator;
    countrySelect: Locator;
    stateInput: Locator;
    cityInput: Locator;
    zipcodeInput: Locator;
    mobileNumberInput: Locator;
    createAccountButton: Locator;
    signupDayInput: Locator;
    signupMonthInput: Locator;
    signupYearInput: Locator;

    constructor(page: Page) {
        this.page = page;
        this.signupText = page.locator("h2:has-text('Enter Account Information')");
        this.genderMaleInput = page.locator('#id_gender1');
        this.genderFemaleInput = page.locator('#id_gender2');
        this.signupDayInput = page.locator("select[data-qa='days']");
        this.signupMonthInput = page.locator("select[data-qa='months']");
        this.signupYearInput = page.locator("select[data-qa='years']");
        this.signupPassword = page.locator("input[data-qa='password']");
        this.firstNameInput = page.locator("input[data-qa='first_name']");
        this.lastNameInput = page.locator("input[data-qa='last_name']");
        this.addressInput = page.locator("input[data-qa='address']");
        this.countrySelect = page.locator("select[data-qa='country']");
        this.stateInput = page.locator("input[data-qa='state']");
        this.cityInput = page.locator("input[data-qa='city']");
        this.zipcodeInput = page.locator("input[data-qa='zipcode']");
        this.mobileNumberInput = page.locator("input[data-qa='mobile_number']");
        this.createAccountButton = page.locator("button[data-qa='create-account']");
    }

    async waitForSignUpText(timeout: number = 30000) {
        await this.signupText.waitFor({ state: 'visible', timeout });
    }


    signUpTextIsVisible() {
        return this.signupText.isVisible();
    }


    fillSignupPassword(password: string) {
        return this.signupPassword.fill(password);
    }

    fillFirstName(firstName: string) {
        return this.firstNameInput.fill(firstName);
    }

    fillLastName(lastName: string) {
        return this.lastNameInput.fill(lastName);
    }

    fillAddress(address: string) {
        return this.addressInput.fill(address);
    }

    selectCountry(country: string) {
        return this.countrySelect.selectOption({ label: country });
    }

    fillState(state: string) {
        return this.stateInput.fill(state);
    }

    fillCity(city: string) {
        return this.cityInput.fill(city);
    }

    fillZipcode(zipcode: string) {
        return this.zipcodeInput.fill(zipcode);
    }

    fillMobileNumber(mobileNumber: string) {
        return this.mobileNumberInput.fill(mobileNumber);
    }

    clickCreateAccountButton() {
        return this.createAccountButton.click();
    }

    async selectSignupTitle(title: string) {
        if (title === 'Mr') {
            await this.genderMaleInput.check();
        } else if (title === 'Mrs') {
            await this.genderFemaleInput.check();
        } else {
            throw new Error(`Invalid title: ${title}`);
        }
    }
    async selectSignupDateOfBirth(day: string, month: string, year: string) {
        const normalizedDay = String(parseInt(day, 10));

        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        let monthLabel = month;
        const monthNum = parseInt(month, 10);
        if (!isNaN(monthNum)) {
            monthLabel = monthNames[Math.max(0, Math.min(11, monthNum - 1))];
        } else {
            const match = monthNames.find(m => m.toLowerCase().startsWith(month.toLowerCase()));
            if (match) monthLabel = match;
        }

        await this.selectOptionByLabelOrValue(this.signupDayInput, normalizedDay);
        await this.selectOptionByLabelOrValue(this.signupMonthInput, monthLabel);
        await this.selectOptionByLabelOrValue(this.signupYearInput, year);
    }

    private async selectOptionByLabelOrValue(locator: Locator, option: string) {
        try {
            await locator.selectOption({ label: option });
        } catch {
            await locator.selectOption({ value: option });
        }
    }
}
