import { Page,Locator } from "@playwright/test";



//class constructor used to intiliza the object 

//varible  called as propertise
//function  called as Methord


export class Homepage         
{   
    // Properties
    page: Page                    //instance variable               //Page interface ==> page variable I Will assign as declaraction
    signup:Locator
    
    constructor(page: Page)    //local variable //constructor helps intilization the object 
    {
        this.page = page          //this key word denote the current object
        this.signup = page.locator('[href="/login"]')

    }

    //Methords (action)
    async gotoHomepage():Promise<void>
    {
        await this.page.goto("https://www.automationexercise.com/")
    }
    async clicksignupLoginBtn():Promise<void>
    {
        await this.signup.click()
    }
}