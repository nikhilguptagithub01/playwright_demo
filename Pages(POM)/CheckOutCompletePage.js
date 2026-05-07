const{expect} = require('@playwright/test');
exports.CheckOutCompletePage = class CheckOutCompletePage {
    constructor(page){
        this.page = page;
        this.checkoutCompleteTitle = page.locator('[data-test="title"]');
        this.checkoutCompletePageImage = page.getByAltText('Pony Express');
        this.checkoutCompleteMessage = page.locator('.complete-header');
        this.checkoutCompleteDescription = page.locator('.complete-text');
        this.backHomeButton = page.locator('[data-test="back-to-products"]');
        this.ProductInToCart = page.locator('[data-test="shopping-cart-link"]');
    }

    async verifyCheckoutCompletePage(){
        await expect(this.checkoutCompleteTitle).toBeVisible();
        await expect(this.checkoutCompleteTitle).toHaveText('Checkout: Complete!');
        await expect(this.checkoutCompletePageImage).toBeVisible();
        await expect(this.checkoutCompleteMessage).toBeVisible();
        await expect(this.checkoutCompleteMessage).toHaveText('Thank you for your order!');
        await expect(this.checkoutCompleteDescription).toBeVisible();
        await expect(this.checkoutCompleteDescription).toHaveText('Your order has been dispatched, and will arrive just as fast as the pony can get there!');
        await expect(this.backHomeButton).toBeVisible();
        await expect(this.backHomeButton).toHaveText('Back Home');
        await expect(this.ProductInToCart).toBeEnabled();
    }

    async clickBackHomeButton(){
        await this.backHomeButton.click();
    }

    async clickProductInToCart(){
        await this.ProductInToCart.click();
    }
};