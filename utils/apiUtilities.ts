import { APIRequestContext } from "@playwright/test";
import validJsonData from '../test-data/validUserData.json'
import urls from "../config/env";
class ApiUtilities {
    constructor(){
        
    }
    //Returns customer id when executed
     async getCustId(request: APIRequestContext, username: string, password: string) {
        let custIdResponse = await request.get(`${urls.baseUrl}/login/${username}/${password}`, {
            headers: {
                'content-type': 'application/json',
                'Accept': 'application/json'
            }
        
        })
        let custIdResJson = await custIdResponse.json();
        return custIdResJson.id;
    }

    //function to get account list array which i will later use to get account number
    async getAccountList(request: APIRequestContext, customerId: number){
        let accountIdResponse = await request.get(`${urls.baseUrl}/customers/${customerId}/accounts`, {
        headers: {
            'content-type': 'application/json',
            'Accept': 'application/json'
        }
        })
        let accountIdResJson = await accountIdResponse.json();
        return accountIdResJson;
        
    }

    //a simple get request to get account detials such as id, account number, balance, etc
    async getAccountDetails(request: APIRequestContext, newAccountId: number){
        let newAccountResponse = await request.get(`${urls.baseUrl}/accounts/${newAccountId}`, 
        {
            headers:{
                "content-type": "application/json",
                "Accept": "application/json"
            }
        }
    )
    let newAccountResJson = await newAccountResponse.json();
    return newAccountResJson;

    }
}

export default ApiUtilities;