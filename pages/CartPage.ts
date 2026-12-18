import { Page, Locator } from '@playwright/test';
export class CartPage {
    readonly page: Page;
    readonly cartItem: Locator;
    readonly cartItemPrice: Locator;
    readonly removeButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartItem = page.locator('.inventory_item_name');
        this.cartItemPrice = page.locator('.inventory_item_price');
        this.removeButton = page.locator('#remove-sauce-labs-backpack');
    }

    async removeProduct() {
        await this.removeButton.click();
    }

}