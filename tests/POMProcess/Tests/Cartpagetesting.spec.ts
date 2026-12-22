import{test,expect} from '@playwright/test'

import { Homepage } from '../Pages/Hompage'
import { Loginpage } from '../Pages/Loginpage'
import {productpage} from '../Pages/Productpage'
import {Cartpage} from '../Pages/cartpage'

test.setTimeout(60000);

test('Add product to cart',async({page})=>
{   const home = new Homepage(page)
    const login = new Loginpage(page)
    const product = new productpage(page)
    const cart  = new Cartpage(page) 

    await home.gotoHomepage()
    await home.clicksignupLoginBtn()
    
    await login.loginAs("newtesting@gmail.com","newtesting@123")
    await login.ClickProductpage()

    //verify the the product page is loaded
    expect(await product.isProductPageLoaded()).toBeTruthy()

    //add 1st product to cart
    await product.AddProductCart(0)
    await product.clickContinueShopping()

    //add 2nd prodict to CART
    await product.AddProductCart(1)
    await product.ClickviewcartLink()

    //verify the the cartpage page is loaded
    expect (await cart.incartpageLoaded()).toBeTruthy()

    //verify the the cartpage how many added product in cart
    expect (await cart.getproductcount()).toBe(2)

    //verify the product name correctly added in cart page
    expect(await cart.getproductname(0)).toBe('Blue Top')
    expect(await cart.getproductname(1)).toBe('Men Tshirt')

    //verify the product price correctly added in cart page
    expect(await cart.getproductprice(0)).toBe('Rs. 500')
    expect(await cart.getproductprice(1)).toContain('400')

    //verify the product Quantity correctly added in cart page
    expect(await cart.getQuantityproduct(0)).toBe(1)
    expect(await cart.getQuantityproduct(1)).toBe(1)

})
