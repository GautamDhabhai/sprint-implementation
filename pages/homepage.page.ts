import{Locator, Page} from '@playwright/test'

class Homepage{
    page: Page;

    //LOCATORS DECLARATION
    accountCreatedMessage: Locator;
    welcomeMessageLocator: Locator;
    variousServiceLinks: Locator;

    constructor(page: Page){
        this.page = page;
        this.welcomeMessageLocator = page.locator('.title');
        this.accountCreatedMessage = page.locator('//div[@id="rightPanel"]/p');
        this.variousServiceLinks = page.getByRole('link', {name: ''});

    }

    async goToServicesLinks(linkName: string): Promise<void>{
        this.variousServiceLinks = this.page.getByRole('link', {name: linkName});
        await this.variousServiceLinks.click();
    }
}

export default Homepage;






