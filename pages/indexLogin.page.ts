import{Locator, Page} from '@playwright/test'
class Login{
    page: Page;

    //LOCATORS DECLARATION
    usernameTF: Locator;
    passwordTF: Locator;
    loginBtn: Locator;
    loginErrorMsg: Locator;

    constructor(page: Page){
        //ASSIGNMENT OF ALL THE LOCATORS
        this.page = page;
        this.loginBtn = page.locator('input[value="Log In"]');
        this.usernameTF = page.locator('input[name="username"]');
        this.passwordTF = page.locator('input[name="password"]');
        this.loginErrorMsg = page.locator('//p[@class="error"]');
        
    }
    async login(userData: any){
       
        await this.usernameTF.fill(userData.username);
        await this.passwordTF.fill(userData.password);
        await this.loginBtn.click();
    }
}

export default Login;






