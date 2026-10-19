import {test, expect} from '@playwright/test'

test.use({video:'on'})



test('videorecord',async({page})=>{
    
    await page.goto("https://demowebshop.tricentis.com/register")

    await page.locator('label~input')

    await expect(page.locator('label~input')).toHaveCount(5)
    await page.waitForTimeout(3000)

})


test('toBeVisible', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator('#Email').fill('sonya.a@gmail.com')
    await page.locator('#Password').fill("sonya@123")
    await page.locator('[value="Log in"]').click()

    const userProfile = page.locator('.account').first()
    console.log(typeof(userProfile))

    await expect(userProfile).toBeVisible()
})