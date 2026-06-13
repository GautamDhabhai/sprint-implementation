import {test as base, Page, expect} from '@playwright/test'
import validUserData from '../test-data/validUserData.json'
import Register from '../pages/register.page.ts'
import Login from '../pages/indexLogin.page.ts';



type ApiFixtures = {
    customerId: number;
};

const test = base.extend<ApiFixtures>({
    customerId: async ({ request, page }, use) => {

        let custID = 0;

        const response = await request.get(
            `https://parabank.parasoft.com/parabank/services/bank/login/${validUserData.username}/${validUserData.password}`,
            { 
                headers: { 
                    'Content-Type': 'application/json',
                    "Accept": "application/json"
                } 
            }
        );
        if (response.ok()) {
            const resJson = await response.json();
            custID=resJson.id;
            //if we have customerId i.e. account is ccreated we need to log in to get the sessionId for authentication purposes in the api calls
            await page.goto('/');
            const login = new Login(page);
            await login.login(validUserData);
        }
        if (custID == 0) {

            console.log('Account deleted. Resitering new one...');
            await page.goto('/');
            const register = new Register(page);
            await register.createAccount(validUserData);
            const retryResponse = await request.get(
                `https://parabank.parasoft.com/parabank/services/bank/login/${validUserData.username}/${validUserData.password}`,
                { 
                    headers: { 
                        'Content-Type': 'application/json',
                        "Accept": "application/json" 
                    } 
                }
            );

            expect(retryResponse).toBeOK();

            const retryJson = await retryResponse.json();
            const retryCustId = retryJson.id;

            if (!retryCustId) {
                throw new Error(
                    'Customer created but customerId could not be retrieved'
                );
            }

            custID = retryCustId;
        }


        await use(custID);
    }
});

export default test;