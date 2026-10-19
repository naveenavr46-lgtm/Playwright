//Assertion = Testing or Verification

//actual
//expected

//Verify that the actual result matches the expected result

//Two Types of Assertion
//1. Hard Assertion
//2. Soft Assertion

//playwright test framework

//Browser Automation + Testing 

import {test, expect} from '@playwright/test'

//expect is playwright function to create an assertion

//1. toBeVisible verify to element present in DOM as well in UI

test('toBeVisible', async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator('#Email').fill('sonya.a@gmail.com')
    await page.locator('#Password').fill("sonya@123")
    await page.locator('[value="Log in"]').click()

    const userProfile = page.locator('.account').first()
    console.log(typeof(userProfile))

    await expect(userProfile).toBeVisible()
})

test('ToBevisible',async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator('#Email').fill('sonya.a@gmail.com')
    await page.locator('#Password').fill("sonya@123986876")
    await page.locator('[value="Log in"]').click()

   const ErrorMsg =  page.locator('[class="validation-summary-errors"]')

   await expect( ErrorMsg ).toBeVisible()
    
})

// tohavetext = to verify the exact visible text of an element 

test('toHavetext',async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator('#Email').fill('sonya.a@gmail.com')
    await page.locator('#Password').fill("sonya@123")
    await page.locator('[value="Log in"]').click()

    const userProfile = page.locator('.account').first()

    await expect(userProfile).toHaveText('sonya.a@gmail.com')

    await expect (page.locator('.ico-logout')).toHaveText('Log out')

})

//tocontain text test the elements its have that visible text contain partcially used forit 
test('toContaintext',async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator('#Email').fill('sonya.a@gmail.com')
    await page.locator('#Password').fill("sonya@123")
    await page.locator('[value="Log in"]').click()

    const userProfile = page.locator('.account').first()

    await expect(userProfile).toContainText('sonya')

    await expect (page.locator('.ico-logout')).toContainText('Log')

})

// tohaveURL its used to test the transaction Url correctly direct to Respective Url

test('tohaveUrl',async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator('[placeholder="Username"]').fill('standard_user')
    await page.locator('#password').fill('secret_sauce')
    await page.locator('[name="login-button"]').click()

    await expect (page).toHaveURL('https://www.saucedemo.com/inventory.html') // Hard aessertion
    await expect (page).toHaveURL(/inventory.html/)//  check partial

    //Hard Assertion = If the Assertion Passess -->Execution continues
    //otherwise = If assertion Fails --> Execution Stop immeditely at the point

})

test('tohaveUrl in amzon',async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.getByPlaceholder('Search Amazon.in').fill('Laptop')
    await page.locator('#nav-search-submit-button').click()

    await expect(page).toHaveURL(/Laptop/)
})

//tohaveTitle = to verify the exact titele text of an element 

test('tohavetitel in amzon',async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.getByPlaceholder('Search Amazon.in').fill('Laptop')
    await page.locator('#nav-search-submit-button').click()

    await expect(page).toHaveTitle('Amazon.in : Laptop')
})

//toBeenable = its is an assertion used to  verify that an element is enabled and we can intertracted with

test('toBeEnabled in amzon',async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.getByPlaceholder('Search Amazon.in').fill('Laptop')
   
   
    const searchbox = page.locator('#nav-search-submit-button')

    await expect (searchbox).toBeEnabled()

    await searchbox.click()

    console.log('search Button worked sucessfully')

    
})


//toBedisabled= to check the elements cofirm to check button,checkbox and othercontrol  its disabled or not 


//tohavevalue to verify the correct value of the input verify the entered value

test('toHaveValue',async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.getByPlaceholder('Search Amazon.in')
   
    const search = page.getByPlaceholder('Search Amazon.in')

    await search.fill('Laptop')

    await expect(search).toHaveValue("Laptop")
})


//toBeChecked verify the check box its clickable are not

test('toBeChecked',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator('#male').check()
    await page.locator('#male').scrollIntoViewIfNeeded()

    await expect(page.locator('#male')).toBeChecked()
})

//unchecked

test('notToBeChecked',async({page})=>{
   await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator('#male').uncheck()
    await page.locator('#male').scrollIntoViewIfNeeded()

    await expect(page.locator('#male')).not.toBeChecked
})

//ToHaveCount to verify count of website display how many product displayed to the user in single page

test('ToHaveCount',async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator('[placeholder="Username"]').fill('standard_user')
    await page.locator('#password').fill('secret_sauce')
    await page.locator('[name="login-button"]').click()

    await page.waitForURL("https://www.saucedemo.com/inventory.html")
    const product = page.locator('.inventory_item_name')
    await expect(product).toHaveCount(6)



})

test('ToHaveCount1',async({page})=>{
    
    await page.goto("https://demowebshop.tricentis.com/register")

    await page.locator('label~input')

    expect(page.locator('label~input')).toHaveCount(5)

})

//Generic teast(ToBe,ToContain, ToEqual,ToBetruthy,ToBefalse)

//tobe

test('tobe',async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator('#Email').fill('sonya.a@gmail.com')
    await page.locator('#Password').fill("sonya@123")
    await page.locator('[value="Log in"]').click()

    const userProfile = await page.locator('.account').first().textContent()

    console.log(userProfile)

    console.log(typeof(userProfile))

    expect(userProfile).toBe('sonya.a@gmail.com')

})

// contain expected string value verify presented or not
test('toContain',async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator('#Email').fill('sonya.a@gmail.com')
    await page.locator('#Password').fill("sonya@123")
    await page.locator('[value="Log in"]').click()

    const userProfile = await page.locator('.account').first().textContent()

    console.log(userProfile)

    console.log(typeof(userProfile))

    expect(userProfile).toContain('sonya')

})


//toequal test the set Array,Object,Type. 
test('ToEqual',async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    await page .locator('#colors').scrollIntoViewIfNeeded()
    

    const list = await page.locator('#colors').selectOption(['red','blue','green','yellow'])
    
    const expectedList = ['red', 'blue', 'green', 'yellow'];

    expect(list).toEqual(expectedList);
    
    console.log(expectedList)
})

//regestion patten
// test('toMatch', async ({ page }) => {
//     const phone = 9080413151
//     expect(phone.toString).toMatch(/^\d[10]$/)
// })


//tobetruthy verfy the test is passed given out as Bollen 

test('ToBetruthy',async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator('#Email').fill('sonya.a@gmail.com')
    await page.locator('#Password').fill("sonya@123")
    await page.locator('[value="Log in"]').click()

    const userProfile = await page.locator('.account').first().textContent()
    console.log(userProfile)

   await expect(userProfile).toBeTruthy()

})


test('ToBefalsy',async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login")
    await page.locator('#Email').fill('sonya.a@gmail.com')
    await page.locator('#Password').fill("sonya@123")
    await page.locator('[value="Log in"]').click()

    const userProfile = await page.locator('//a[text()="sonya.a@gmail.com"]').first().isVisible()
    console.log(userProfile)

   await expect(userProfile).toBeFalsy()

})



















//toHaveText ==> verify the exact visible text of an element
//Hard Assertion ==> If the assertion passes --> execution continues
//               ==> If the assertion fails --> execution stops immediately at the point
//toBeEnabled ==> it is an assertion used to verify that an element is enabled and we can interacted with it
//toBeDisabled ==> it is used to verify that an input, button, checkbox or other control is disabled


