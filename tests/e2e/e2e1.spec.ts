import {test, expect} from '@playwright/test'
import validUser from '../../test-data/e2e1.json';


import Homepage from '../../pages/homepage.page.ts';
import Register from '../../pages/register.page.ts';
import Login from '../../pages/indexLogin.page.ts';
import Account from '../../pages/openAccount.page.ts';
import Transfer from '../../pages/transferFunds.page.ts';
import ApiUtilities from '../../utils/apiUtilities.ts';

const userName = validUser.username
const password = validUser.password



test("e2e transfer validation via ui + api @e2e", async ({ page, request }) => {

   
    let apiUtilities = new ApiUtilities();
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

    //now getting before balance from source and destination accounts via API calls
    let customerId = await apiUtilities.getCustId(request, userName, password);
    let accountsList = await apiUtilities.getAccountList(request, customerId);
    let sourceAccountIdViaApi = accountsList[0].id;
    let sourceAccountDetailsBefore = await apiUtilities.getAccountDetails(request, sourceAccountIdViaApi);
    let sourceAccountBalanceBefore = sourceAccountDetailsBefore.balance;
    let destinationAccountDetailsBefore = await apiUtilities.getAccountDetails(request, Number(newAccountId));
    let destinationAccountBalanceBefore = destinationAccountDetailsBefore.balance;

    //now transfering money via UI
    let transferAmt = 100;
    await homepage.goToServicesLinks('Transfer Funds');
    const transfer = new Transfer(page);
    //let sourceAccountId = await transfer.getSelectedFromAccount();
    await transfer.transferAmount(String(transferAmt), String(newAccountId));
    await expect(transfer.transferSuccessMsg).toBeVisible();

    //verifying balance updates via API
    let sourceAccountDetailsAfter = await apiUtilities.getAccountDetails(request, sourceAccountIdViaApi);
    let sourceAccountBalanceAfter = sourceAccountDetailsAfter.balance;
    let destinationAccountDetailsAfter = await apiUtilities.getAccountDetails(request, Number(newAccountId));
    let destinationAccountBalanceAfter = destinationAccountDetailsAfter.balance;

    expect(Number(sourceAccountBalanceBefore) - transferAmt).toEqual(Number(sourceAccountBalanceAfter));
    expect(Number(destinationAccountBalanceBefore) + transferAmt).toEqual(Number(destinationAccountBalanceAfter));


    
});

