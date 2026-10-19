//Hooks are used to execute common code before or after test cases
// They help us avoid repating the same setup and cleanup code every test

//beforeall() --> once run before all test cases   : used to connect server and database
//afterall()   --> once run after  all test cases : used to close the data.clean up data 
//beforeeach() --> runs before each tests : used to lanch the URL common setup
//aftereach() --> runs after each test   :used screenshot ,test data cleaned




import {test,expect} from '@playwright/test'

test.beforeAll,(async()=>{
  console.log("Start")

  
})


test.beforeEach('Hooks in Playwright',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    console.log("beforeEach")
    
})


test('tobevisible',async({page})=>{

  console.log("tobevisible")

  const text = await page.locator('#name')
  await text.fill('Naveen')
  
  await expect(text).toHaveValue('Naveen');



})


test('test 2 ',async({page})=>{
  console.log("test 2")
  
  const x = await page.locator('#male')
  await x.scrollIntoViewIfNeeded
  await x.click()
  await expect(x).toBeChecked()
} )


test('test3not.toBeChecked()',async({page})=>{
  console.log("test3not.toBeChecked()")
  const b = await page.locator('input[value="female"]')
  await b.scrollIntoViewIfNeeded()

  await expect(b).not.toBeChecked()
})


test.afterEach(async({page})=>{
  console.log("afterEach")
  await page.screenshot({path:`Hooks/test_${Date.now()}.png`,fullPage:true})
})

test.afterAll(async()=>{
  console.log("Stop")
  
  
})


