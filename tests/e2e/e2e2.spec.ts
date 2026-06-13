import {test, expect} from '@playwright/test';
import validUser from '../../test-data/e2e2.json';
import urls from '../../config/env.ts';
import Register from '../../pages/register.page.ts';
import Login from '../../pages/indexLogin.page.ts';
import Homepage from '../../pages/homepage.page.ts';
import Account from '../../pages/openAccount.page.ts';
import Transfer from '../../pages/transferFunds.page.ts';

test("e2e transfer validation via ui + api @e2e", async ({ page, request }) => {

     await page.goto('/');
        const loggedIn = new Login(page);
        await loggedIn.login(validUser);
        if(await page.url().includes('login.htm')){
        const register = new Register(page);
        await register.createAccount(validUser);
        console.log('User account created successfully');
        }

    //creating new account via UI
    const homepage = new Homepage(page);
    await homepage.goToServicesLinks('Open New Account');
    const account = new Account(page);
    await account.openAccount('SAVINGS');
    let newAccountId = await account.getAccountId();
    await expect(account.openAccountSuccessMsg).toBeVisible();

    //now transfering money via UI
    let transferAmt = 100;
    await homepage.goToServicesLinks('Transfer Funds');
    const transfer = new Transfer(page);
    await transfer.transferAmount(String(transferAmt), String(newAccountId));
    await expect(transfer.transferSuccessMsg).toBeVisible();

    //now getting transaction history for new account to see there exists a trasnfer
    let transactionResponse = await request.get(`${urls.baseUrl}/accounts/${newAccountId}/transactions`, {
        headers: {
            'content-type' : 'application/json',
            'Accept': 'application/json'
        }
    })
    let transactionJson = await transactionResponse.json();
    console.log(transactionJson);
    await expect(transactionJson[0].description).toBe('Funds Transfer Received')



    
});

