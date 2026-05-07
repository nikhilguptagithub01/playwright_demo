const {expect} = require('@playwright/test');
exports.LoginPage = class LoginPage {
    constructor(page){
        this.page = page;
        this.usernameInput = page.locator('[data-test="username"]');
        this.passwordInput = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-button"]');
        this.swagLabsLogo = page.getByText('Swag Labs');
        this.loginErrorMessage = page.locator('[data-test="error"]');
        this.loginErrorButton = page.locator('[data-test="error"] button');
    }
    async openLoginPage(){
        await this.page.goto('https://www.saucedemo.com/');
        await expect(this.swagLabsLogo).toBeVisible();
    }

    async loginError(){
        await expect(this.loginErrorMessage).toBeVisible();
        //await expect(this.loginErrorMessage).toContainText('Epic sadface: You can only access \'/inventory.html\' when you are logged in.');
        await this.loginErrorButton.click();
    }

    async loginIntoSite(username, password){
        if(username === '' || password === ''){
            await this.loginButton.click();
            //await expect(this.loginErrorMessage).toBeVisible();
            //await this.loginErrorButton.click();
            console.log('Username or password is empty');
        } else if (username !== 'standard_user' && password !== 'secret_sauce'){
            console.log('Invalid username or password');
        } else {
            await expect(this.loginErrorMessage).toBeHidden();
            await this.usernameInput.fill(username);
            await this.passwordInput.fill(password);
            await this.loginButton.click();
        }

    }

}; 