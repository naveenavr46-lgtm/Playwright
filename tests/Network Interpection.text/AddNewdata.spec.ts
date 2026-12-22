import { test,Expect, expect } from "@playwright/test";


test('AddNewData in API',async({page})=>{

    await page.route('**/api/v1/fruits',async route =>{

       const response = await route.fetch() 
       const json = await response.json()

       json.push({Name:'Naveen',id:101})
       json.push({Name:'Hari',id:102})
       json.push({Name:'Priya',id:103})
       json.push({Name:'Arumugam',id:104})

        //Fullfilling the original response, while patching the response body
       await route.fulfill({response,json})
       console.log("API Response:", json);
       console.log(await page.locator('body').innerText());

       
    })

    await page.goto("https://demo.playwright.dev/api-mocking/")

    await expect(page.getByText('Naveen')).toBeVisible()
    await expect(page.getByText('Hari')).toBeVisible()
    await expect(page.getByText('priya')).toBeVisible()
    await expect(page.getByText('Arumugam')).toBeVisible()
    await expect(page.getByText('Playwright')).toBeVisible()

    await page.waitForTimeout(10000)

     
})



