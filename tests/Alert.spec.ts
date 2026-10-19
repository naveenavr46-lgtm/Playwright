import { test, expect } from '@playwright/test';

test('accept',async({page})=>{
    await page.goto ("https://letcode.in/alert/")

    page.on('dialog',async(dialog)=>{    //on() event handeler 
        await dialog.accept()
        
   })
    await page.locator('#accept').click()
    await page.waitForTimeout(2000)
})

test('dismiss',async({page})=>{
      await page.goto("https://letcode.in/alert")

        page.on('dialog',async(P1)=>{
                await P1.dismiss() 
                 console.log(await P1.message())

                 expect (P1.message()).toContain("Are you happy with LetCode?")
        })
        await page.locator("#confirm").click()
         await page.waitForTimeout(3000)

       

})

test('input alert',async({page})=>{
        await page.goto("https://letcode.in/alert")

        page.on('dialog',async(b2)=>{
                await b2.accept('Naveen')
        })
        await page.locator('#prompt').click()
        await page.waitForTimeout(3000)

})
        



// 
//     Register Alert Handler        on()
//             |
//     Click Button
//             |
//     Alert Triggered or open
//             |
//     Handler catches Alert(dialog)
//             |
//     Accept / Dissmiss