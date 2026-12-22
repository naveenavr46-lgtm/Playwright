import { Page,Locator } from "@playwright/test";



export class Cartpage
{   
    page:Page
    cartproduct:Locator
    productname:Locator
    productprice:Locator
    productQuantity:Locator
    ProductTotal:Locator
    shopingcart:Locator

    constructor(page:Page)
    {
        this.page=page
        this.cartproduct=page.locator(".cart_product")
        this.productname=page.locator("td h4 a")
        this.productprice=page.locator(".cart_price p")
        this.productQuantity=page.locator(".cart_quantity button ")
        this.ProductTotal=page.locator(".cart_total_price")
        this.shopingcart=page.getByText("Shopping Cart")

    }

    //Methord
    async incartpageLoaded():Promise<boolean>
    { 
        await this.page.waitForLoadState('load')
        return await this.shopingcart.isVisible()

    }

    async getproductcount():Promise<number>
    {
        return await this.cartproduct.count()
    }
    async getproductname(index:number):Promise<string|null>
    {
        return await this.productname.nth(index).textContent()
    }
    async getallproductname() :Promise<void>
    {
        const productname = await this.productname.allInnerTexts()
        console.log(productname)
    }
    async getproductprice(index:number):Promise<string|null>
    {
        return await this.productprice.nth(index).textContent()
    }
    async getQuantityproduct(index:number):Promise<number>
    {
       const quantity =  await this.productQuantity.nth(index).textContent()
       return Number(quantity)  //type coverction "12" convert to number = 12
    }
    async getTotalprice(index:number)
    {
        return this.ProductTotal.nth(index).textContent()

    }
    

}
