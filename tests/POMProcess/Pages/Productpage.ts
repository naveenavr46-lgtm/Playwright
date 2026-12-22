import { Page,Locator } from "@playwright/test";



export class productpage{

    page:Page
    prouctHeader: Locator    // intilization
    imageRapper : Locator
    addTocartBtn :   Locator
    continueShopping : Locator
    viewCart : Locator



    constructor(page:Page)
    {
        this.page = page       // decalaraction
        this.prouctHeader = page.locator('.title.text-center')
        this.imageRapper = page.locator('.product-image-wrapper')
        this.addTocartBtn = page .locator('.productinfo.text-center>.btn.btn-default.add-to-cart')
        this.continueShopping = page.getByText("Continue Shopping")
        this.viewCart = page.locator('[href="/view_cart"]').last()
       // this.viewCart = page.locator('//u/parent::a[@href="/view_cart"]')
       

    }

    //Methord
   async isProductPageLoaded():Promise<Boolean>
   {

    await this.page.waitForLoadState('load')
    return await this.prouctHeader.isVisible()  // makesure elements present in DOM are not given the answer true or fales
   }

   async AddProductCart(index:number):Promise<void>
   {
    await this.imageRapper.nth(index).hover()
    await this.addTocartBtn.nth(index).click()
   }
   async clickContinueShopping():Promise<void>
   {
        await this.continueShopping.click()
    }
    async ClickviewcartLink():Promise<void>
    {
        await this.viewCart.click()
    }
}
