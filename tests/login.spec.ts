import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

//valid login

test('login with valid credentials', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
        'standard_user', 'secret_sauce'
    );
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});


//Invalid login
test('login with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login('wrong user', 'wrong password');
    await expect(loginPage.errorMessage).toBeVisible();
});

//Empty password
test('login with empty password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login(
        'standard_user', '');
    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Password is required');

});

//locked out user
test('Login with locked out user', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();
    await loginPage.login('locked_out_user', 'secret_sauce');
    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Sorry, this user has been locked out.');
});