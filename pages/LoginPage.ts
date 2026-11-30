import { Locator, Page } from "@playwright/test";

 export class LoginPage{
    readonly page : Page;
    readonly userNameInput : Locator;
    readonly passwordInput : Locator;
    readonly loginButton : Locator;

    constructor(page : Page){
        this.page = page;
        this.userNameInput = page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });

    }

    /**
     * to open URL in browser
     */
    async gotoOrangeHrm(){
       await this.page.goto("/web/index.php/auth/login");
    }

    /**
     * To login to OrnageHRM 
     * @param userName 
     * @param password 
     */

    async loginOrangeHrm(userName: string, password: string){
      await this.userNameInput.fill(userName);
      await  this.passwordInput.fill(password);
      await  this.loginButton.click();
    }






}