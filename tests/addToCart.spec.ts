import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';



test('login with valid credentials', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        'standard_user', 'secret_sauce')


    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProductToCart();


    await expect(inventoryPage.cartBadge).toHaveText('1');
    await inventoryPage.cartIcon.click();

    const cartPage = new CartPage(page);
    await expect(cartPage.cartItem).toHaveText('Sauce Labs Backpack');
    await expect(cartPage.cartItemPrice).toHaveText('$29.99');
    await page.pause();
});