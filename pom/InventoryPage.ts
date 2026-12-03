import { Page, Locator } from '@playwright/test';

export class InventoryPage {
    readonly cartBadge: Locator;

    constructor(private readonly page: Page) {
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    }

    async addToCart(product: string) {
        await this.page.locator(`[data-test="add-to-cart-${product}"]`).click();
    }
}