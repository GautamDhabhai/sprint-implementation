import test from '../../fixtures/api.fixture.ts'
import {expect} from '@playwright/test'
import validJsonData from '../../test-data/validUserData.json'
import urls from '../../config/env.ts'
let userName = validJsonData.username;
let password = validJsonData.password;

let custId: number;

test("get customer id @api", async ({customerId, request}) => {
    let response = await request.get(`${urls.baseUrl}/login/${userName}/${password}`, {
        headers: {
            'content-type': 'application/json',
            'Accept': 'application/json'
        }
    
    })
    let resJson = await response.json();
    custId = resJson.id;
    console.log(`customer id retrieved: ${customerId}`);
    //console.log('cust from json: ', custId)

})

test("get accounts list @api", async({customerId, request}) => {
    let response = await request.get(`${urls.baseUrl}/customers/${customerId}/accounts`, {
        headers: {
            'content-type': 'application/json',
            'Accept': 'application/json'
        }
    
    })
    let resJson = await response.json();
    console.log(resJson);
})

test("expect account list response to be 200 @api", async({customerId, request}) => {
    let response = await request.get(`${urls.baseUrl}/customers/${customerId}/accounts`, {
        headers: {
            'content-type': 'application/json',
            'Accept': 'application/json'
        }
    
    })
    let responseStatus = response.status();
    console.log(`Response status is: ${responseStatus}`)
    expect(responseStatus).toBe(200);
})

//defect occured here  
test.fixme("expect 404 status code for random customer id @api", async({customerId, request}) => {
    let invalidCustId = 1234;
    let response = await request.get(`${urls.baseUrl}/customers/${invalidCustId}/accounts`, {
        headers: {
            'content-type': 'application/json',
            'Accept': 'application/json'
        }
    
    })
    let responseStatus = response.status();
    console.log(`Response status is: ${responseStatus}`)
    expect(responseStatus).toBe(404);
})

//defect occured here
test.fixme("expect 400 status code for non-numeric customer id @api", async({customerId, request}) => {
    let invalidCustId = "abc";
    let response = await request.get(`${urls.baseUrl}/customers/${invalidCustId}/accounts`, {
        headers: {
            'content-type': 'application/json',
            'Accept': 'application/json'
        }
    
    })
    let responseStatus = response.status();
    let resJson = response.json();
    console.log(`Response status is: ${responseStatus}`)
    console.log(`Response body is: ${resJson}`)
    expect(responseStatus).toBe(400);
})



