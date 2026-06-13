import test from '../../fixtures/api.fixture.ts'
import {expect} from '@playwright/test'
import validJsonData from '../../test-data/validUserData.json'
import urls from '../../config/env.ts'
import ApiUtilities from '../../utils/apiUtilities.ts'
let userName: string = validJsonData.username;
let password: string = validJsonData.password;

test("transfer amount from one account to other @api", async({customerId, request, page}) => {
    let apiData = new ApiUtilities();
    const custId = await apiData.getCustId(request, userName, password);
    let accountList = await apiData.getAccountList(request, custId)
    let accountId = accountList[0].id;
    console.log(accountId);

    //now creating account


    let createAccountResponse = await page.request.post(`${urls.baseUrl}/createAccount`, {
    headers: {
        'content-type': 'application/json',
        'Accept': 'application/json'
    },
    params: {
        customerId: customerId,
        newAccountType: 0,
        fromAccountId: accountId
    }
    })
    console.log(createAccountResponse.status());
    let createAccountResJson = await createAccountResponse.json();
    await expect(createAccountResponse).toBeOK()
    let newAccountId = createAccountResJson.id;
    console.log("new account id: ", newAccountId);
    let apiUtilities = new ApiUtilities();
    let sourceAccountDetails = await apiUtilities.getAccountDetails(request, accountId);
    let sourceAccountBalance = sourceAccountDetails.balance;
    console.log("Source Account Balance: ", sourceAccountBalance);

    let toAccountDetails = await apiUtilities.getAccountDetails(request, newAccountId);
    let toAccountBalance = toAccountDetails.balance;
    console.log("Destination Account Balance: ", toAccountBalance);

    const transferViaApi = await request.post(`${urls.baseUrl}/transfer`,{
        headers:{
            "content-type": "application/json",
            "Accept": "application/json"
        },
        params:{
            fromAccountId: accountId,
            toAccountId: newAccountId,
            amount: (sourceAccountBalance - 50),
        }
    })
    await expect(transferViaApi).toBeOK()
    console.log(transferViaApi.status());
    let transferResJson = await transferViaApi.text();
    console.log(transferResJson);
})

test("transfer amount returns error from random account to other @api", async({customerId, request, page}) => {
    let apiData = new ApiUtilities();
    const custId = await apiData.getCustId(request, userName, password);
    let accountList = await apiData.getAccountList(request, custId)
    let actualFromAccountId = accountList[0].id;
    let randomFromAccountId = 98765;

    //now creating account
    let createAccountResponse = await page.request.post(`${urls.baseUrl}/createAccount`, {
    headers: {
        'content-type': 'application/json',
        'Accept': 'application/json'
    },
    params: {
        customerId: customerId,
        newAccountType: 0,
        fromAccountId: actualFromAccountId
    }
    })
    console.log(createAccountResponse.status());
    let createAccountResJson = await createAccountResponse.json();
    await expect(createAccountResponse).toBeOK()
    let newAccountId = createAccountResJson.id;
    console.log("new account id: ", newAccountId);
    let apiUtilities = new ApiUtilities();

    const transferViaApi = await request.post(`${urls.baseUrl}/transfer`,{
        headers:{
            "content-type": "application/json",
            "Accept": "application/json"
        },
        params:{
            fromAccountId: randomFromAccountId,
            toAccountId: newAccountId,
            amount: 100,
        }
    })
    await expect(transferViaApi).not.toBeOK()
    console.log("Status Code: ",transferViaApi.status());
})