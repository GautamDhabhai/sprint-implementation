import {test as base, Page} from '@playwright/test'
import validUserData from '../test-data/validUserData.json'
import Register from '../pages/register.page.ts'
import Login from '../pages/indexLogin.page.ts';

type LoggedInUser = {
    userLoggedInPage: Page
}

const test = base.extend<LoggedInUser>({
    userLoggedInPage: async ({page}, use) => {
        await page.goto('/');
        const loggedIn = new Login(page);
        await loggedIn.login(validUserData);
        if(await page.url().includes('login.htm')){
        const register = new Register(page);
        await register.createAccount(validUserData);
        console.log('User account created successfully');
    }
        await use(page);
}
})

export default test;
