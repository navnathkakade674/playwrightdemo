import {Page, Locator} from '@playwright/test'

 export class LoginPage{
    // make locator as readonly
    readonly page:Page;
    readonly usernametextbox:Locator;
    readonly passwordtextbox:Locator;
    readonly loginbt:Locator;
    readonly forgotpassbt:Locator;
    readonly invalidcredsmg:Locator;

    // assign the locator value by using constructor
    constructor(page:Page)
    {
     this.page=page;
     this.usernametextbox=page.locator("input[name='username']");
     this.passwordtextbox=page.locator("input[name='password']");
     this.loginbt=page.locator("button[type='submit']");
     this.forgotpassbt=page.getByText("Forgot your password?");
     this.invalidcredsmg=page.getByText("Invalid credentials");
    }

    // create the actions/methods

    async userlogin(username:string, password:string):Promise<void>
    {
        await this.usernametextbox.fill(username);
        await this.passwordtextbox.fill(password);
        await this.loginbt.click();
    }

    async forgotpasswordValidation():Promise<void>
    {
      await this.forgotpassbt.click();
    }



    




}

