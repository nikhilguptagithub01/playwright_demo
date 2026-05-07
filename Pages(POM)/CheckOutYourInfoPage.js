const { expect } = require("@playwright/test")
exports.CheckOutYourInfoPage = class CheckOutYourInfoPage {
    constructor(page){
        this.page = page;
        this.CheckoutYourInfoPageTitle = page.locator('[data-test="title"]');
        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.lastNameInput = page.locator('[data-test="lastName"]');
        this.postalCodeInput = page.locator('[data-test="postalCode"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.ProductInToCart = page.locator('[data-test="shopping-cart-link"]');
        this.cancelButton = page.locator('[data-test="cancel"]');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    async verifyCheckOutYourInfoPage(){
        await expect(this.CheckoutYourInfoPageTitle).toBeVisible();
        await expect(this.CheckoutYourInfoPageTitle).toHaveText('Checkout: Your Information');
        await expect(this.ProductInToCart).toBeVisible();
        await expect(this.ProductInToCart).toBeEnabled();
        await expect(this.firstNameInput).toBeVisible();
        await expect(this.lastNameInput).toBeVisible();
        await expect(this.postalCodeInput).toBeVisible();
        await expect(this.continueButton).toBeVisible();
        await expect(this.cancelButton).toBeVisible();
        await expect(this.errorMessage).toBeHidden();
    }

    async clickContinueButton(){
        await this.continueButton.click();
    }

    async clickCancelButton(){
        await this.cancelButton.click();
    }

    async clickProductInToCart(){
        await this.ProductInToCart.click();
    }

    async fillCheckOutYourInfoForm(firstName, lastName, postalCode){
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }


};