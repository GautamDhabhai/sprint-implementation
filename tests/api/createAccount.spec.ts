import test from '../../fixtures/api.fixture.ts'
import {expect} from '@playwright/test'
import validJsonData from '../../test-data/validUserData.json'
import urls from '../../config/env.ts'
import ApiUtilities from '../../utils/apiUtilities.ts'

let userName: string = validJsonData.username;
let password: string = validJsonData.password;

test("create account @api", async({customerId, request, page}) => {
    let apiData = new ApiUtilities();
    const custId = await apiData.getCustId(request, userName, password);
    let accountList = await apiData.getAccountList(request, custId)
    let accountId = accountList[0].id;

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
    console.log("Details of created account are: ", createAccountResJson);
})


test("verify created account exists in db @api", async({customerId, request, page}) => {
    let apiData = new ApiUtilities();
    const custId = await apiData.getCustId(request, userName, password);
    let accountList = await apiData.getAccountList(request, custId)
    let accountId = accountList[0].id;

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
    //console.log(await createAccountResponse.text())
    console.log(createAccountResponse.url());
    let createAccountResJson = await createAccountResponse.json();
    let newAccountId = createAccountResJson.id;
    console.log('New account id is: ', newAccountId)

    //now getting response from particular account id
    let newAccountResponse = await page.request.get(`${urls.baseUrl}/accounts/${newAccountId}`, 
        {
            headers:{
                "content-type": "application/json",
                "Accept": "application/json"
            }
        }
    )
    let newAccountResJson = await newAccountResponse.json();
    expect(newAccountResponse).toBeOK();
    expect(newAccountResJson.id).toBe(newAccountId);
    
})



test("create account returns error for a random account id @api", async({customerId, request, page}) => {
    let apiData = new ApiUtilities();
    //custId was used for debugging to make sure customerId from api fixture is same as the customerId of username assocciated account
    const custId = await apiData.getCustId(request, userName, password);
    let accountId = 98765;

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

    //verfying API response
    console.log(createAccountResponse.status());
    let createAccountResJson = await createAccountResponse.text();
    expect(createAccountResponse.status()).toBe(400)
    console.log("Details of created account are: ", createAccountResJson);
})

