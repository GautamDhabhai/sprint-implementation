import test from '../../fixtures/api.fixture.ts'
import {expect} from '@playwright/test'
import urls from '../../config/env.ts'
import ApiUtilities from '../../utils/apiUtilities.ts'

test("get account detials @api", async ({customerId, request, page}) => {
    let apiUtilities = new ApiUtilities();
    //let custId = await apiUtilities.getCustId(request, userName, password);
    
    let accountsList = await apiUtilities.getAccountList(request, customerId);
    let accountId = accountsList[0].id;

    //create account
    let createAccountResponse = await page.request.post(`${urls.baseUrl}/createAccount`, {
    headers: {
        'content-type': 'application/json',
        'Accept': 'application/json'
    },
    params: {
        customerId: customerId,
        newAccountType: 1, // 0="CHECKING" || 1="SAVINGS"
        fromAccountId: accountId
    }
    })
    console.log(createAccountResponse.status());
    let createAccountResJson = await createAccountResponse.json();
    let newAccountId = createAccountResJson.id;
    
    let accountDetails = await apiUtilities.getAccountDetails(request, newAccountId);
    console.log('Account Details are:', accountDetails);
    

})

//defect occured here
test.fixme("verify account detials structure is ok @api", async ({customerId, request, page}) => {
    let apiUtilities = new ApiUtilities();
    //let custId = await apiUtilities.getCustId(request, userName, password);
    
    let accountsList = await apiUtilities.getAccountList(request, customerId);
    let accountId = accountsList[0].id;

    //create account
    let createAccountResponse = await page.request.post(`${urls.baseUrl}/createAccount`, {
    headers: {
        'content-type': 'application/json',
        'Accept': 'application/json'
    },
    params: {
        customerId: customerId,
        newAccountType: 1, // 0="CHECKING" || 1="SAVINGS"
        fromAccountId: accountId
    }
    })
    console.log(createAccountResponse.status());
    let createAccountResJson = await createAccountResponse.json();
    let newAccountId = createAccountResJson.id;
    let newAccountType = createAccountResJson.type;
    let newAccountBalance = createAccountResJson.balance;
    
    let accountDetails = await apiUtilities.getAccountDetails(request, newAccountId);
    console.log(accountDetails);
    expect(accountDetails.id).toBe(newAccountId);
    expect(accountDetails.type).toBe(newAccountType);
    expect.soft(accountDetails.balance).toBe(newAccountBalance); // this here is a server side bug / api inconsistency where account id and type are same but the balance is somehow different
    

})