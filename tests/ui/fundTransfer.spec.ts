import test from '../../fixtures/accountCreation.fixture'
import {expect} from '@playwright/test'
import Homepage from '../../pages/homepage.page.ts'
import Account from '../../pages/openAccount.page.ts';
import Transfer from '../../pages/transferFunds.page.ts';


// Validate successful fund transfer between accounts
test("transfer funds from one account to another", async({userLoggedInPage}) => {

    // Create destination account for transfer
    const homepage = new Homepage(userLoggedInPage);
    await homepage.goToServicesLinks('Open New Account');
    const account = new Account(userLoggedInPage);
    await account.openAccount('SAVINGS');
    await expect(account.openAccountSuccessMsg).toBeVisible();
    let newAccountId = await account.getAccountId();

    // Transfer funds and verify success
    await homepage.goToServicesLinks('Transfer Funds');
    const transfer = new Transfer(userLoggedInPage);
    await transfer.transferAmount('100', String(newAccountId));
    await expect(transfer.transferSuccessMsg).toBeVisible();
    
})

// Known defect: application allows negative transfers
//defect occured here
test.fixme("transfer negative funds from one account to another", async({userLoggedInPage}) => {

    // Create destination account
    const homepage = new Homepage(userLoggedInPage);
    await homepage.goToServicesLinks('Open New Account');
    const account = new Account(userLoggedInPage);
    await account.openAccount('SAVINGS');
    await expect(account.openAccountSuccessMsg).toBeVisible();
    let newAccountId = await account.getAccountId();

    // Attempt invalid transfer using negative amount
    await homepage.goToServicesLinks('Transfer Funds');
    const transfer = new Transfer(userLoggedInPage);
    await transfer.transferAmount('-100', String(newAccountId));
    await expect(transfer.transferSuccessMsg).not.toBeVisible();
    
})

// Known defect: insufficient balance validation missing
//defect occured here
test.fixme("transfer more than available balance from one account to another @ui", async({userLoggedInPage}) => {

    // Create destination account
    const homepage = new Homepage(userLoggedInPage);
    await homepage.goToServicesLinks('Open New Account');
    const account = new Account(userLoggedInPage);
    await account.openAccount('SAVINGS');
    await expect(account.openAccountSuccessMsg).toBeVisible();
    let newAccountId = await account.getAccountId();

    // Attempt overdraft transfer
    await homepage.goToServicesLinks('Transfer Funds');
    const transfer = new Transfer(userLoggedInPage);
    await transfer.transferAmount('99999', String(newAccountId));
    await expect(transfer.transferSuccessMsg).not.toBeVisible();
    
})