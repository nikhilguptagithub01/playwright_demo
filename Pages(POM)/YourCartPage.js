const {expect} = require('@playwright/test');
//const { InventoryPage } = require('./InventoryPage.spec');
exports.YourCartPage = class YourCartPage {
    constructor(page){
        this.page = page;
        this.yourCartTitle = page.locator('[data-test="title"]');
        this.qtylabel = page.locator('[data-test="cart-quantity-label"]');
        this.qtydescription = page.locator('[data-test="cart-desc-label"]');
        this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
        this.checkoutButton = page.locator('[data-test="checkout"]');        
        this.cartlist = page.locator('.cart_list');
        this.cartItems = page.locator('.cart_item');
        this.ProductInToCart = page.locator('[data-test="shopping-cart-link"]');
    }
    async verifyYourCartPage(){
        await expect(this.yourCartTitle).toBeVisible();
        await expect(this.yourCartTitle).toHaveText('Your Cart');
        await expect(this.qtylabel).toBeVisible();
        await expect(this.qtylabel).toHaveText('QTY');
        await expect(this.qtydescription).toBeVisible();
        await expect(this.qtydescription).toHaveText('Description');
        await expect(this.continueShoppingButton).toBeVisible();
        await expect(this.continueShoppingButton).toHaveText('Continue Shopping');
        await expect(this.checkoutButton).toBeVisible();
        await expect(this.checkoutButton).toHaveText('Checkout');
        await expect(this.ProductInToCart).toBeEnabled();
    }

    async clickContinueShoppingButton(){
        await this.continueShoppingButton.click();
       // await InventoryPage.verifyProductsPage(this.page);
    }

    async clickCheckoutButton(){
        await this.checkoutButton.click();
    }

    async verifyYourCartPageIsEmpty(){
        await expect(this.cartItems).toHaveCount(0);
        await expect(this.cartItems).toBeHidden();
    }

    async verifyYourCartPageHasItems(){
        await expect(this.cartItems).toHaveCountGreaterThan(0);
        await expect(this.cartItems).toBeVisible();
    }

    async verifyYourCartPageHasSpecificItem(itemName){
        const specificItem = this.cartItems.filter({ hasText: itemName });
        await expect(specificItem).toHaveCount(1);
        await expect(specificItem).toBeVisible();
    }

    async verifyYourCartPageDoesNotHaveSpecificItem(itemName){
        const specificItem = this.cartItems.filter({ hasText: itemName });
        await expect(specificItem).toHaveCount(0);
        await expect(specificItem).toBeHidden();
    }

    async getCartItemsCount(){
        return await this.cartItems.count();
    }

    async iterateThruCartItems(removeButtonflag = false){
        const items = await this.cartItems.all();
        
        for (const item of items) {
        const qty_count = await item.locator('.cart_quantity').innerText();
        const name = await item.locator('.inventory_item_name').innerText();
        const description = await item.locator('.inventory_item_desc').innerText();
        const price = await item.locator('.inventory_item_price').innerText();
        const removeButton = item.locator('button').filter({ hasText: 'Remove' });
        if (removeButtonflag === true) {
            await removeButton.click();
            console.log(`Item: ${name} has been removed from the cart.`);
            }else{ 
            console.log(`Item: ${name} | Price: ${price} | Quantity: ${qty_count} | Description: ${description}`);
        }
        }
    }

};
