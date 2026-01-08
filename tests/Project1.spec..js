import{test,expect} from '@playwright/test'

test("Project1",async({page})=>
{
await page.goto("https://www.saucedemo.com/")
await page.locator('[data-test="username"]').fill('standard_user')
await page.locator('[data-test="password"]').fill('secret_sauce')
await page.locator('[data-test="login-button"]').click()
await page.locator('.right_component select').selectOption({ index: 2 })
const productsCard=page.locator('.inventory_list .inventory_item')
const count=await productsCard.count()

let counting=0
let product=['Sauce Labs Backpack','Sauce Labs Bolt T-Shirt']
for (let item of product) { 
 await page.locator('.inventory_list .inventory_item').filter({ hasText: item }).locator('[id*="add-to-cart"]').click();
 counting++
 }
 console.log(counting)
 await page.locator('.shopping_cart_link').click()
 await expect(page.locator('[class="cart_item"]')).toHaveCount(counting)
 await page.pause()
})