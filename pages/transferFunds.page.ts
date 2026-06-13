import{Locator, Page} from '@playwright/test'

class Transfer{
    page: Page;

    //LOCATORS DECLARATION
    amountInputTF: Locator;
    fromAccountSelectorDD: Locator;
    toAccountSelectorDD: Locator;
    transferButton: Locator;
    transferSuccessMsg: Locator;

    constructor(page: Page){
        this.page = page;
        this.amountInputTF = page.locator('input[id="amount"]');
        this.toAccountSelectorDD = page.locator('select[id="toAccountId"]');
        this.fromAccountSelectorDD = page.locator('select[id="fromAccountId"]');
        this.transferButton = page.getByRole('button', {name: 'Transfer'});
        this.transferSuccessMsg = page.getByRole('heading', { name: 'Transfer Complete!' });
        
    }

    async transferAmount(amount: string, toAccount: string){
        await this.amountInputTF.fill(amount);
        await this.toAccountSelectorDD.selectOption(toAccount);
        this.page.on('request', req => {
            if (req.url().includes('transfer')) {
                console.log("TRANSFER REQUEST:", req.method(), req.url());
            }  
        });
        await this.transferButton.click();
    }

    async getSelectedFromAccount() {
        return await this.fromAccountSelectorDD.inputValue();
    }


}

export default Transfer;






