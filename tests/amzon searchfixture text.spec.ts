import { test as base,  } from "@playwright/test";
import { Page } from "@playwright/test";


type myfixture ={

    search : Page

}

 export const test = base.extend<myfixture>({
    
    search : async({page},use)=>{
        await page.goto('https://www.amazon.in/')
        await page.getByPlaceholder('Search Amazon.in').fill('Toy')
        await page.locator('[type="submit"]').click()

        await use (page) //playwright pass all the fum=nction to page to search
    }
})