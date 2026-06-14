import test from '../../fixtures/accountCreation.fixture.ts';
import { expect } from '@playwright/test';
import Login from '../../pages/indexLogin.page.ts'
import validUserData from '../../test-data/validUserData.json'
import invalidLoginData from '../../test-data/invalidLoginData.json'

// Ensure test user exists before running login-related tests
test("REGISTER IF NOT REGISTERED @ui", async ({userLoggedInPage}) => {
        console.log('Creating account if not registered')
});


// Validate successful login with valid credentials
test("LOGIN @ui", async ({page}) => {
        await page.goto('/');
        const login = new Login(page);
        await login.login(validUserData);
});

// Validate login behavior with invalid credentials
test("LOGIN WITH INVALID CREDENTIALS @ui", async ({page}) => {
     await page.goto('/');
        const login = new Login(page);
        await login.login(invalidLoginData);
        await expect(login.loginErrorMsg).toBeVisible();
});