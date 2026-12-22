import {test} from './Logincustom fixture text.spec'
import { expect } from '@playwright/test'


test('Teast case 1',async({login})=>{
    await expect(login).toHaveURL('https://www.saucedemo.com/inventory.html')
})


test('Teast case 2',async({login})=>{
    await expect(login).toHaveTitle('Swag Labs')
})


test('Teast case 3',async({login})=>{
    const producttitel = login.locator('.title')
    expect(producttitel).toBeVisible()
})
