// @ts-check
import { test, expect } from '@playwright/test';
import { type } from 'node:os';
import testdata from '../TestData/testdata.json';

const { LoginPage } = require('../Pages(POM)/LoginPage');
const { InventoryPage } = require('../Pages(POM)/InventoryPage');
const { YourCartPage } = require('../Pages(POM)/YourCartPage');
const { CheckOutYourInfoPage } = require('../Pages(POM)/CheckOutYourInfoPage');
const { CheckOutOverviewPage } = require('../Pages(POM)/CheckOutOverviewPage');
const { CheckOutCompletePage } = require('../Pages(POM)/CheckOutCompletePage');


test.describe('SauceDemo Tests', () => {
  /** @type{LoginPage} */
  let loginPage;
  /** @type{InventoryPage} */
  let inventoryPage;
  /** @type{YourCartPage} */
  let yourCartPage;
  /** @type{CheckOutYourInfoPage} */
  let checkOutYourInfoPage;
  /** @type{CheckOutOverviewPage} */
  let checkOutOverviewPage;
  /** @type{CheckOutCompletePage} */
  let checkOutCompletePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    yourCartPage = new YourCartPage(page);
    checkOutYourInfoPage = new CheckOutYourInfoPage(page);
    checkOutOverviewPage = new CheckOutOverviewPage(page);
    checkOutCompletePage = new CheckOutCompletePage(page);

    await loginPage.openLoginPage();
  });

  test.afterEach(async ({ page }) => {
    await page.close();
  });

  /*test('Login with invalid credentials', async () => {
        await loginPage.loginIntoSite(testdata.data_credentials[1].username, testdata.data_credentials[1].password);
        await loginPage.loginError();
    });
    
    test('Login with empty credentials', async () => {
        await loginPage.loginIntoSite('', '');
        await loginPage.loginError();
    });*/

   /*test('Login with valid credentials', async () => {
        await loginPage.loginIntoSite(testdata.data_credentials[0].username, testdata.data_credentials[0].password);
        await expect(inventoryPage.verifyProductsPage).toBeTruthy();
    });*/

    test('Buy the products successfully', async () => {
        //Login with valid credentials
        await loginPage.loginIntoSite(testdata.data_credentials[0].username, testdata.data_credentials[0].password);
        //Add products to cart
        await inventoryPage.verifyProductsPage();
        await inventoryPage.setProductSortOption(testdata.sortproducts[0].sort);
        await inventoryPage.addProductToCart(testdata.buyproducts[0].product1);
        await inventoryPage.addProductToCart(testdata.buyproducts[0].product2); 
        await inventoryPage.addProductToCart(testdata.buyproducts[0].product3);
        await inventoryPage.removeProductFromCart(testdata.buyproducts[0].product3);
        await inventoryPage.navigateToCart();

        //Verify products in cart and checkout
        await yourCartPage.verifyYourCartPage();
        await yourCartPage.verifyYourCartPageHasSpecificItem(testdata.buyproducts[0].product1);
        await yourCartPage.verifyYourCartPageHasSpecificItem(testdata.buyproducts[0].product2);
        await yourCartPage.verifyYourCartPageDoesNotHaveSpecificItem(testdata.buyproducts[0].product3);
        await yourCartPage.iterateThruCartItems();
        await yourCartPage.clickCheckoutButton();

        //checkout your information
        await checkOutYourInfoPage.verifyCheckOutYourInfoPage();
        await checkOutYourInfoPage.fillCheckOutYourInfoForm('Nikhil', 'Gupta', '110076');
        await checkOutYourInfoPage.clickContinueButton();

        //checkout overview
        await checkOutOverviewPage.verifyCheckOutOverviewPage();
        await checkOutOverviewPage.iterateThruCartItems();
        await checkOutOverviewPage.verifysubTotal();
        await checkOutOverviewPage.verifyTax();
        await checkOutOverviewPage.verifyTotal();
        await checkOutOverviewPage.clickFinishButton();

        //checkout complete
        await checkOutCompletePage.verifyCheckoutCompletePage();
        await checkOutCompletePage.clickBackHomeButton();
        await inventoryPage.verifyProductsPage();

    });


});