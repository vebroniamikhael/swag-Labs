import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('Complete checkout successfully', async ({ page }) => {

    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');


    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProductToCart();
    await inventoryPage.cartIcon.click();


    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.checkoutButton.click();
    await checkoutPage.enterCustomerInformation(
        'Tota',
        'Mikhael',
        '12345'
    );
    await checkoutPage.continueButton.click();
    await checkoutPage.finishButton.click();


    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');

});
