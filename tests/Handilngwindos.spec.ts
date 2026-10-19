import {test, expect} from '@playwright/test'



test('window handeling single page',async({page})=>{

    await page.goto("https://letcode.in/window/")
    

    const [newpage] = await Promise.all([   // destructure array newpage store to as "Popup"elements  
         page.waitForEvent('popup'),        //wait for popus
         page.locator('button#home').click()
    ])

    await newpage.locator('[placeholder="Search practice labs..."]').fill('Playwrigth')
    await page.waitForTimeout(1000)

})






//page --> locator click --> one tab/a new window open (popup)
//page --> represents tab 1 --> https://letcode.in/window
//newPage --> represents tab 2 --> https://letcode.in/test

//page.waitForEvent('popup')

/*
    page
    |
    wait for popup
    | 
    | (click)
    |
    new browser tab open
    |
    |
    page.waitForEvent('popup') --> returns that Page Object
    |
    |
    newPage

*/


//Restructuring
const fruits =['Orange','Apple','pipnapple']

const [F1,F2,F3] = fruits

console.log(F3)