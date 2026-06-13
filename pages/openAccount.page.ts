import{Locator, Page} from '@playwright/test'

class Account{
    page: Page;

    //LOCATORS DECLARATION
    accountTypeSelectDD: Locator;
    accountNumberSelectDD: Locator;
    openAccountButton: Locator;
    openAccountSuccessMsg: Locator;
    newAccountId: Locator;

    constructor(page: Page){
        this.page = page;
        this.accountTypeSelectDD = page.locator('select[id="type"]');
        this.accountNumberSelectDD = page.locator('//select[@id="fromAccountId"]');
        this.openAccountButton = page.getByRole('button', {name: 'Open New Account'});
        this.openAccountSuccessMsg = page.getByRole('heading', { name: 'Account Opened!' })
        this.newAccountId = page.locator('#newAccountId');
    }

    async openAccount(accType: string){
        await this.accountTypeSelectDD.selectOption(accType);
        await this.openAccountButton.click();
    }

    async getAccountId(){
        return await this.newAccountId.textContent();
    }

}

export default Account;






