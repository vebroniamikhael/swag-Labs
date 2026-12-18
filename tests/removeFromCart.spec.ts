import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test('Remove product from cart successfully', async ({ page }) => {
    //login
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');

    // Add product
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProductToCart();

    //open cart 
    await inventoryPage.cartIcon.click();

    //remove product 
    const cartPage = new CartPage(page);
    await cartPage.removeProduct();

    // verify removal
    await expect(cartPage.cartItem).toHaveCount(0);
    await expect(inventoryPage.cartBadge).toHaveCount(0);
});
