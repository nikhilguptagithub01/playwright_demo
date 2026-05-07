const {expect} = require('@playwright/test');
exports.InventoryPage = class InventoryPage{
    constructor(page){
        this.page=page;
        this.productsTitle = page.locator('[data-test="title"]');
        this.productSortContainer = page.locator('[data-test="product-sort-container"]');
        this.ProductInToCart = page.locator('[data-test="shopping-cart-link"]');
        //Bikelight
        this.productBikeLight = page.getByRole('link',{name:'Sauce Labs Bike Light'}).first();
        this.productBikeDescription = page.getByText('A red light isn\'t the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.');
        this.productBikeLightPrice = page.getByText('$9.99');
        this.productBikeLightAddToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
        this.productBikeLightRemoveButton = page.locator('[data-test="remove-sauce-labs-bike-light"]');
        //Backpack
        this.productBackpack = page.getByRole('link',{name:'Sauce Labs Backpack'}).first();
        this.productBackpackDescription = page.getByText('Carry.allthethings()', { exact: false });
        this.productBackpackPrice = page.getByText('$29.99');
        this.productBackpackAddToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.productBackpackRemoveButton = page.locator('[data-test="remove-sauce-labs-backpack"]');
        //T-shirt
        this.productTshirt = page.getByRole('link',{name:'Sauce Labs Bolt T-Shirt'}).first();
        this.productTshirtDescription = page.getByText('Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.');
        this.productTshirtPrice = page.locator('[data-test="inventory-item-price"]').nth(2)
        this.productTshirtAddToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
        this.productTshirtRemoveButton = page.locator('[data-test="remove-sauce-labs-bolt-t-shirt"]');
        //Fleece Jacket
        this.productFleeceJacket = page.getByRole('link',{name:'Sauce Labs Fleece Jacket'}).first();
        this.productFleeceJacketDescription = page.getByText('It\'s not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing cruise to a busy day at the office.');
        this.productFleeceJacketPrice = page.getByText('$49.99');
        this.productFleeceJacketAddToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]');
        this.productFleeceJacketRemoveButton = page.locator('[data-test="remove-sauce-labs-fleece-jacket"]');
        //Onesie
        this.productOnesie = page.getByRole('link',{name:'Sauce Labs Onesie'}).first();
        this.productOnesieDescription = page.getByText('Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won\'t unravel.');
        this.productOnesiePrice = page.getByText('$7.99');
        this.productOnesieAddToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-onesie"]');
        this.productOnesieRemoveButton = page.locator('[data-test="remove-sauce-labs-onesie"]');
        //Test AllTheThings
        this.productTestAllTheThings = page.getByRole('link',{name:'Test.allTheThings() T-Shirt (Red)'}).first();
        this.productTestAllTheThingsDescription = page.getByText('This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.');
        this.productTestAllTheThingsPrice = page.locator('[data-test="inventory-item-price"]').nth(5);
        this.productTestAllTheThingsAddToCartButton = page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]'); 
        this.productTestAllTheThingsRemoveButton = page.locator('[data-test="remove-test.allthethings()-t-shirt-(red)"]');

    }

    async verifyProductsPage(){
        await expect(this.productsTitle).toBeVisible();
        await expect(this.productSortContainer).toBeVisible();
        await expect(this.ProductInToCart).toBeVisible();
    }

    async verifyBikeLightProducts(){
        await expect(this.productBikeLight).toBeVisible();
        await expect(this.productBikeDescription).toBeVisible();
        await expect(this.productBikeLightPrice).toBeVisible();
        await expect(this.productBikeLightAddToCartButton).toBeVisible();
    }

    async verifyBackpackProducts(){
        await expect(this.productBackpack).toBeVisible();
        await expect(this.productBackpackDescription).toBeVisible();
        await expect(this.productBackpackPrice).toBeVisible();
        await expect(this.productBackpackAddToCartButton).toBeVisible();
    }

    async verifyTshirtProducts(){
        await expect(this.productTshirt).toBeVisible();
        await expect(this.productTshirtDescription).toBeVisible();
        await expect(this.productTshirtPrice).toBeVisible();
        await expect(this.productTshirtAddToCartButton).toBeVisible();
    }   

    async verifyFleeceJacketProducts(){ 
        await expect(this.productFleeceJacket).toBeVisible();
        await expect(this.productFleeceJacketDescription).toBeVisible();
        await expect(this.productFleeceJacketPrice).toBeVisible();
        await expect(this.productFleeceJacketAddToCartButton).toBeVisible();
    }

    async verifyOnesieProducts(){
        await expect(this.productOnesie).toBeVisible();
        await expect(this.productOnesieDescription).toBeVisible();
        await expect(this.productOnesiePrice).toBeVisible();
        await expect(this.productOnesieAddToCartButton).toBeVisible();
    }   

    async verifyTestAllTheThingsProducts(){
        await expect(this.productTestAllTheThings).toBeVisible();
        await expect(this.productTestAllTheThingsDescription).toBeVisible();
        await expect(this.productTestAllTheThingsPrice).toBeVisible();
        await expect(this.productTestAllTheThingsAddToCartButton).toBeVisible();
    }   

    async setProductSortOption(option){
        await this.productSortContainer.selectOption(option);
        await expect(this.productSortContainer).toHaveValue(option);
    }

    async navigateToCart(){
        await this.ProductInToCart.click();
    }

    async removeProductFromCart(product){
        switch(product){
            case 'Bike Light':
                await this.productBikeLightRemoveButton.scrollIntoViewIfNeeded();
                await this.productBikeLightRemoveButton.click();
                await expect(this.productBikeLightAddToCartButton).toBeVisible();
                break; 
            case 'Backpack':
                await this.productBackpackRemoveButton.scrollIntoViewIfNeeded();
                await this.productBackpackRemoveButton.click();
                await expect(this.productBackpackAddToCartButton).toBeVisible();
                break; 
            case 'T-Shirt':
                await this.productTshirtRemoveButton.scrollIntoViewIfNeeded();
                await this.productTshirtRemoveButton.click();
                await expect(this.productTshirtAddToCartButton).toBeVisible();
                break;
            case 'Fleece Jacket':  
                await this.productFleeceJacketRemoveButton.scrollIntoViewIfNeeded();
                await this.productFleeceJacketRemoveButton.click();
                await expect(this.productFleeceJacketAddToCartButton).toBeVisible();
                break; 
            case 'Onesie':
                await this.productOnesieRemoveButton.scrollIntoViewIfNeeded();
                await this.productOnesieRemoveButton.click();
                await expect(this.productOnesieAddToCartButton).toBeVisible();
                break;
            case 'Test.allTheThings() T-Shirt (Red)':
                await this.productTestAllTheThingsRemoveButton.scrollIntoViewIfNeeded();
                await this.productTestAllTheThingsRemoveButton.click();
                await expect(this.productTestAllTheThingsAddToCartButton).toBeVisible();
                break; 
            default:
                console.log('Product not found for removal');
        }
    }

    async addProductToCart(product){
        switch(product){
            case 'Bike Light':
                await this.verifyBikeLightProducts();
                await this.productBikeLightAddToCartButton.scrollIntoViewIfNeeded();
                await this.productBikeLightAddToCartButton.click();
                await expect(this.productBikeLightRemoveButton).toBeVisible();
                break;
            case 'Backpack':
                await this.verifyBackpackProducts();
                await this.productBackpackAddToCartButton.scrollIntoViewIfNeeded();
                await this.productBackpackAddToCartButton.click();
                await expect(this.productBackpackRemoveButton).toBeVisible();
                break;
            case 'T-Shirt':
                await this.verifyTshirtProducts();
                await this.productTshirtAddToCartButton.scrollIntoViewIfNeeded();
                await this.productTshirtAddToCartButton.click();
                await expect(this.productTshirtRemoveButton).toBeVisible();
                break;
            case 'Fleece Jacket':
                await this.verifyFleeceJacketProducts();
                await this.productFleeceJacketAddToCartButton.scrollIntoViewIfNeeded();
                await this.productFleeceJacketAddToCartButton.click();
                await expect(this.productFleeceJacketRemoveButton).toBeVisible();
                break;
            case 'Onesie':
                await this.verifyOnesieProducts();
                await this.productOnesieAddToCartButton.scrollIntoViewIfNeeded();
                await this.productOnesieAddToCartButton.click();
                await expect(this.productOnesieRemoveButton).toBeVisible();
                break;
            case 'Test.allTheThings() T-Shirt (Red)':
                await this.verifyTestAllTheThingsProducts();
                await this.productTestAllTheThingsAddToCartButton.scrollIntoViewIfNeeded();
                await this.productTestAllTheThingsAddToCartButton.click();
                await expect(this.productTestAllTheThingsRemoveButton).toBeVisible();
                break;
            default:
                console.log('Product not found for addition to cart');
        }
    }
};