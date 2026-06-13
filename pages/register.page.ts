import{Locator, Page} from '@playwright/test'

class Register{
    page: Page;

    //LOCATORS DECLARATION
    registerLink: Locator;
    firstNameTF: Locator;
    lastnameTF: Locator;
    addressTF: Locator;
    cityTF: Locator;
    stateTF: Locator;
    zipcodeTF: Locator;
    phoneTF: Locator;
    ssnTF: Locator;
    usernameTF: Locator;
    passwordTF: Locator;
    confirmPasswordTF: Locator;
    registerBtn: Locator;
    firstNameError: Locator;
    usernameError: Locator;
    confirmPasswordError: Locator;

    constructor(page: Page){
        //ASSIGNMENT OF ALL THE LOCATORS
        this.page = page;
        this.registerLink = page.getByRole('link', {name: 'Register'});
        this.firstNameTF = page.locator('input[id="customer.firstName"]');
        this.lastnameTF = page.locator('input[id="customer.lastName"]');
        this.addressTF = page.locator('input[id="customer.address.street"]');
        this.cityTF = page.locator('input[id="customer.address.city"]');
        this.stateTF = page.locator('input[id="customer.address.state"]');
        this.zipcodeTF = page.locator('input[id="customer.address.zipCode"]');
        this.phoneTF = page.locator('input[id="customer.phoneNumber"]');
        this.ssnTF = page.locator('input[id="customer.ssn"]');
        this.usernameTF = page.locator('input[id="customer.username"]');
        this.passwordTF = page.locator('input[id="customer.password"]');
        this.confirmPasswordTF = page.locator('input[id="repeatedPassword"]');
        this.registerBtn = page.getByRole('button', {name: 'Register'});
        this.firstNameError = page.locator('span[id="customer.firstName.errors"]');
        this.usernameError = page.locator('span[id="customer.username.errors"]');
        this.confirmPasswordError = page.locator('span[id="repeatedPassword.errors"]');
    }

    //method to test a scenario where a account is being registered
    async createAccount(userData: any){
        await this.registerLink.click();
        await this.firstNameTF.fill(userData.firstName);
        await this.lastnameTF.fill(userData.lastName);
        await this.addressTF.fill(userData.address);
        await this.cityTF.fill(userData.city);
        await this.stateTF.fill(userData.state);
        await this.zipcodeTF.fill(userData.zipcode);
        await this.phoneTF.fill(userData.phone);
        await this.ssnTF.fill(userData.ssn);
        await this.usernameTF.fill(userData.username);
        await this.passwordTF.fill(userData.password);
        await this.confirmPasswordTF.fill(userData.confirmPassword);
        //await this.page.pause();
        await this.registerBtn.click();
    }
}

export default Register;






