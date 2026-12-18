import { Page, Locator } from '@playwright/test';
export class InventoryPage {
    readonly page: Page;
    readonly addToCartButton: Locator;
    readonly cartBadge: Locator;
    readonly cartIcon: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addToCartButton = page.locator('#add-to-cart-sauce-labs-backpack');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.cartIcon = page.locator('.shopping_cart_link');

    }

    async addProductToCart() {
        await this.addToCartButton.click();
    }
}