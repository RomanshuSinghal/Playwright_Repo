import { test, expect } from '../base';
import { DashboardPage } from '../../pageObjects/DashboardPage';

test.describe('Login Page UI Element Visibility', () => {
  test('Verify Login Page UI Elements Visibility', async ({ page, loginPage }) => {
    const dashboardPage = new DashboardPage(page);
    const homePageLinkColor = await dashboardPage.verifyHomePageLinkOrangeColor();
    expect(homePageLinkColor).toBe('rgb(255, 165, 0)');
    const brandName=await dashboardPage.getBrandName();
    console.log(brandName);
    const brandLocators = await dashboardPage.getBrandLocators();
    console.log(brandLocators);
    //await dashboardPage.clickAllBrandLocators()
  });
});
