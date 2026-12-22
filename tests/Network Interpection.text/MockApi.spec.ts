import { test,expect } from "@playwright/test";



test('Api request Mock using Playright',async({page,request})=>{

    

    await page.route('**/*',async route =>{

        const json = [
            {name: 'Nike' , id : 102},
            {name: 'Addidas',id: 103},
            {name: 'Blackberry',id: 104},
            {name: 'KFC',id:105},
        ]
        await route.fulfill({json})
    })

    await page.goto("https://demo.playwright.dev/api-mocking/")

    await page.waitForTimeout(5000)

    const response = await request.get("https://demo.playwright.dev/api-mocking/")
    
    expect(response.status()).toBe(200);

    console.log(response.status())

})