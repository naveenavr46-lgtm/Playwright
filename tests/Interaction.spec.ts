import {test,expect} from '@playwright/test';



test('intraction',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    
    await page.locator("//a[text()='Data Entry Form']").click()
    await page.locator("[placeholder='Enter Name']").fill('Naveen')
    await page.locator("[placeholder='Enter Name']").press('Tab')
    await page.locator("#email").fill('Naveen@gmail.com')
    await page.getByPlaceholder("Enter Phone").fill('9080415235')
    await page.getByText("Address").fill("Karayanchavadi")
    await page.locator('#male').check()
    await page.locator('#female').check()
    await page.locator('#male').scrollIntoViewIfNeeded()
    await page.locator('//label[text()="Sunday"]').check()
    await page.locator('#monday').check()
    await page.locator('//input[@value="tuesday"][@id="tuesday"]').check()
    await page.locator('[class="form-check-input"][id="wednesday"]').check()
    await page.getByLabel("Thursday").check()
    await page.getByText("Friday").check()
    await page.getByText("Saturday").check()
    await page.getByLabel('Country').selectOption('canada')
    await page.locator('#colors').selectOption(['red','blue']);
})

test('toContain',async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    
    await page.locator('#animals').scrollIntoViewIfNeeded()
    const Animal = await page.locator('[class="form-control"][id="animals"]').selectOption('cat')
    
    await page .waitForTimeout(3000)
    await expect(Animal).toContain('cat')


})

test('tobevisible',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator('input[id="datepicker"]').scrollIntoViewIfNeeded()
     await page .waitForTimeout(3000)
     await page.locator('#datepicker').click()
     const calendar = page.locator('.ui-state-default[data-date="1"]')
     await calendar.click();

    await expect(calendar).toBeVisible();
    
    

})

test('toBeVisible2',async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator('#txtDate').scrollIntoViewIfNeeded()
    await page.locator('[id="txtDate"]').click()
    const date = await page.locator('.ui-state-default[data-date="2"]')
    await date.click()

    expect(date).toBeVisible()



})
//checkin inputs in DOM
test('ToHaveValue',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator('#singleFileInput').scrollIntoViewIfNeeded()
    const files = await page.locator('#singleFileInput')
    await files.setInputFiles('C:\\NAVEEN .jpeg')
    await page.waitForTimeout(1000)

    expect(files).toHaveValue('NAVEEN .jpeg')



})

test('uploads',async({page})=>{
     await page.goto("https://testautomationpractice.blogspot.com/")
     await page.locator('#multipleFilesInput').scrollIntoViewIfNeeded()
     const upload = await page.locator('#multipleFilesInput')

      await upload.setInputFiles([
  'C:\\NAVEEN .jpeg',
  'C:\\Naveen Aadhar card.jpeg'])


  const count = await upload.evaluate(input => input.files.length);

    expect(count).toBe(2);

     
     
    
     
});









