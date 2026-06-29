import { Page } from '@playwright/test';

export class PageLoadUtility {
    private page: Page;
    private maxRetries: number = 3;
    private timeout: number = 30000; // 30 seconds

    constructor(page: Page, maxRetries: number = 3, timeout: number = 30000) {
        this.page = page;
        this.maxRetries = maxRetries;
        this.timeout = timeout;
    }

    /**
     * Navigate to URL with automatic reload on failure
     * @param url - URL to navigate to
     * @param waitForSelector - Optional selector to wait for page load completion
     */
    async navigateWithRetry(url: string, waitForSelector?: string): Promise<void> {
        let lastError: Error | null = null;

        for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
            try {
                console.log(`🔄 Navigating to ${url} (Attempt ${attempt}/${this.maxRetries})`);
                await this.page.goto(url, { waitUntil: 'networkidle' });

                // Wait for specific element if provided
                if (waitForSelector) {
                    await this.page.waitForSelector(waitForSelector, { timeout: this.timeout });
                } else {
                    // Wait for page to be ready
                    await this.page.waitForLoadState('networkidle');
                }

                console.log(`✅ Page loaded successfully on attempt ${attempt}`);
                return;
            } catch (error) {
                lastError = error as Error;
                console.error(`❌ Page load failed on attempt ${attempt}: ${lastError.message}`);

                if (attempt < this.maxRetries) {
                    console.log(`🔁 Reloading page...`);
                    try {
                        await this.page.reload({ waitUntil: 'networkidle' });
                        console.log(`✅ Page reloaded, retrying navigation...`);
                    } catch (reloadError) {
                        console.error(`❌ Reload failed: ${(reloadError as Error).message}`);
                    }
                }
            }
        }

        throw new Error(`❌ Failed to load page after ${this.maxRetries} attempts. Last error: ${lastError?.message}`);
    }

    /**
     * Reload page if it's not responsive
     */
    async reloadIfNeeded(indicator?: string): Promise<void> {
        try {
            if (indicator) {
                // Wait for indicator element - if it fails, reload
                await this.page.waitForSelector(indicator, { timeout: 5000 });
            } else {
                // Check if page is responsive
                await this.page.evaluate(() => {
                    return document.readyState === 'complete';
                });
            }
            console.log('✅ Page is responsive');
        } catch (error) {
            console.log(`⚠️ Page not responsive, reloading...`);
            await this.page.reload({ waitUntil: 'networkidle' });
            console.log('✅ Page reloaded');
        }
    }

    /**
     * Wait for element with automatic reload on timeout
     * @param selector - Element selector to wait for
     * @param timeout - Timeout in milliseconds
     */
    async waitForElementWithRetry(selector: string, timeout: number = this.timeout): Promise<void> {
        try {
            await this.page.waitForSelector(selector, { timeout });
            console.log(`✅ Element found: ${selector}`);
        } catch (error) {
            console.log(`⚠️ Element not found, reloading page...`);
            await this.page.reload({ waitUntil: 'networkidle' });
            await this.page.waitForSelector(selector, { timeout });
            console.log(`✅ Element found after reload: ${selector}`);
        }
    }
}
