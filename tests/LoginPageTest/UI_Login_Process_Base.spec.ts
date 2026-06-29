import { test, expect } from '../base';
import { DashboardPage } from '../../pageObjects/DashboardPage';

test.describe('Login Process using base login fixture', () => {
  test('should be logged in before test starts', async ({ page, loginPage }) => {
    const dashboardPage = new DashboardPage(page);
    const homePageLinkColor = await dashboardPage.verifyHomePageLinkOrangeColor();
    expect(homePageLinkColor).toBe('rgb(255, 165, 0)');
  });
});
