const {expect} = require('@playwright/test');
exports.CheckOutOverviewPage = class CheckOutOverviewPage {
    constructor(page){
        this.page = page;
        this.CheckoutOverviewPageTitle = page.locator('[data-test="title"]');
        this.qtylabel = page.locator('[data-test="cart-quantity-label"]');
        this.qtydescription = page.locator('[data-test="cart-desc-label"]');
        this.cartlist = page.locator('.cart_list');
        this.cartItems = page.locator('.cart_item');
        this.finishButton = page.locator('[data-test="finish"]');
        this.cancelButton = page.locator('[data-test="cancel"]');
        this.ProductInToCart = page.locator('[data-test="shopping-cart-link"]');
        this.paymentInformationLabel = page.locator('[data-test="payment-info-label"]');
        this.paymentInformationValue = page.locator('[data-test="payment-info-value"]');
        this.shippingInformationLabel = page.locator('[data-test="shipping-info-label"]');
        this.shippingInformationValue = page.locator('[data-test="shipping-info-value"]');
        this.subTotalLabel = page.locator('[data-test="subtotal-label"]');
        this.taxLabel = page.locator('[data-test="tax-label"]');
        this.totalLabel = page.locator('[data-test="total-label"]');
        this.CalculatetotalPrice = 0;
        this.calculateTax = 0;

    }

    async verifyCheckOutOverviewPage(){
        await expect(this.CheckoutOverviewPageTitle).toBeVisible();
        await expect(this.CheckoutOverviewPageTitle).toHaveText('Checkout: Overview'); 
        await expect(this.qtylabel).toBeVisible();
        await expect(this.qtylabel).toHaveText('QTY');
        await expect(this.qtydescription).toBeVisible();
        await expect(this.qtydescription).toHaveText('Description');
        await expect(this.finishButton).toBeVisible();
        await expect(this.finishButton).toHaveText('Finish');
        await expect(this.cancelButton).toBeVisible();
        await expect(this.cancelButton).toHaveText('Cancel');
        //await expect(this.ProductInToCart).toBeDisabled();

    }

    async clickFinishButton(){
        await this.finishButton.click();
    }

    async clickCancelButton(){
        await this.cancelButton.click();
    }

    async iterateThruCartItems(){
        const items = await this.cartItems.all();
        
        for (const item of items) {
        const qty_count = await item.locator('.cart_quantity').innerText();
        const name = await item.locator('.inventory_item_name').innerText();
        const description = await item.locator('.inventory_item_desc').innerText();
        const price = await item.locator('.inventory_item_price').innerText();
        console.log(`Price: ${price}`);
        this.CalculatetotalPrice += parseFloat(price.replace('$', ''));

        console.log(`Each Pricce: ${this.CalculatetotalPrice}`);
        const removeButton = item.locator('button').filter({ hasText: 'Remove' });
        await expect(removeButton).toBeHidden();
        console.log(`Item: ${name} | Price: ${price} | Quantity: ${qty_count} | Description: ${description}`);
        }
        console.log(`Total Price: ${this.CalculatetotalPrice.toFixed(2)}`);
    }

    async verifysubTotal(){
        await expect(this.subTotalLabel).toBeVisible();
        const subTotalLabelText = await this.subTotalLabel.innerText();
        const actualsubTotalValue = parseFloat(subTotalLabelText.replace(/[^0-9.]/g, ''));
        console.log(`Subtotal: ${actualsubTotalValue}`);
        await expect(actualsubTotalValue).toBe(parseFloat(this.CalculatetotalPrice.toFixed(2)));
        console.log(`Subtotal: ${subTotalLabelText}`);
    }

    async verifyTax(){
        await expect(this.taxLabel).toBeVisible();
        const taxText = await this.taxLabel.innerText();
        const actualtaxValue = parseFloat(taxText.replace(/[^0-9.]/g, ''));
        console.log(`Tax: ${actualtaxValue}`);
        this.calculateTax = this.CalculatetotalPrice * 0.08; // Assuming tax rate is 8%
        console.log(`Calculated Tax: ${this.calculateTax.toFixed(2)}`);
        await expect(actualtaxValue).toBe(parseFloat(this.calculateTax.toFixed(2)));
        console.log(`Tax: ${taxText}`);
    }

    async verifyTotal(){
        await expect(this.totalLabel).toBeVisible();
        const totalLabelText = await this.totalLabel.innerText();
        const actualTotalValue = parseFloat(totalLabelText.replace(/[^0-9.]/g, ''));
        console.log(`Total: ${actualTotalValue}`);
        const expectedTotal = this.CalculatetotalPrice + this.calculateTax;
        await expect(actualTotalValue).toBe(parseFloat(expectedTotal.toFixed(2)));
        console.log(`Total: ${totalLabelText}`);
    }

    async verifyPaymentInformation(){
        await expect(this.paymentInformationLabel).toBeVisible();
        await expect(this.paymentInformationLabel).toContainText('Payment Information:');
        await expect(this.paymentInformationValue).toBeVisible();
        const paymentInfoText = await this.paymentInformationValue.innerText();
        console.log(`Payment Information: ${paymentInfoText}`);
    }

    async verifyShippingInformation(){
        await expect(this.shippingInformationLabel).toBeVisible();
        await expect(this.shippingInformationLabel).toContainText('Shipping Information:');
        await expect(this.shippingInformationValue).toBeVisible();
        const shippingInfoText = await this.shippingInformationValue.innerText();
        console.log(`Shipping Information: ${shippingInfoText}`);
    }

    

    
    
};