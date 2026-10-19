import { test,expect } from "@playwright/test";

test('iframe',async({page})=>{
    await page.goto("https://letcode.in/frame")
    const frame1 = await page.frameLocator('iframe[id="firstFr"]')

    await frame1.getByPlaceholder('Enter name').fill('Naveen')
    await page.waitForTimeout(3000)

    //iframe inside iframe handele

   const frame2 = await frame1.frameLocator('[title="Inner Frame"]')

   await frame2.locator('[name="email"]').fill('gamail.com')

    await page.waitForTimeout(3000)

})

//iframe inside iframe handele


