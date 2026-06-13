import { test, expect } from '@playwright/test';
import fixtureTest from '../../fixtures/accountCreation.fixture.ts'
import Register from '../../pages/register.page.ts'
import Homepage from '../../pages/homepage.page.ts'
import Account from '../../pages/openAccount.page.ts';
import validUserData from '../../test-data/validUserData.json'
import invalidUserData from '../../test-data/invalidUserData.json'

test("VALID REGISTRATION @ui", async ({page}) => {
     await page.goto('/');
        const register = new Register(page);
        await register.createAccount(validUserData);
});


test("INVALID REGISTRATION WITH MANDATORY FIELDS BLANK @ui", async ({page}) => {
     await page.goto('/');
        const register = new Register(page);
        await register.createAccount(invalidUserData);
        await expect(register.firstNameError).toBeVisible();
        await expect(register.firstNameError).toHaveText('First name is required.');
        await expect(register.usernameError).toBeVisible();
        await expect(register.usernameError).toHaveText('Username is required.');
});

test("INVALID REGISTRATION WITH PASSWORD AND CONFIRM PASSWORD BEING DIFFERENT @ui", async ({page}) => {
     await page.goto('/');
        const register = new Register(page);
        await register.createAccount(invalidUserData);
        await expect(register.confirmPasswordError).toBeVisible();
        await expect(register.confirmPasswordError).toHaveText('Passwords did not match.')
});

fixtureTest("CREATE BANK ACCOUNT", async ({userLoggedInPage}) => {
        const homepage = new Homepage(userLoggedInPage);
        await homepage.goToServicesLinks('Open New Account');
        const account = new Account(userLoggedInPage);
        await account.openAccount('CHECKING');
        await expect(account.openAccountSuccessMsg).toBeVisible();

});

