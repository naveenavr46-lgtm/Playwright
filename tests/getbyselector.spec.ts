import {test} from '@playwright/test';

test('getbymethord', async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    
    //get by text:
    await page.locator('text=Data Entry Form').click();        // 1st click
    await page.locator("//h3[contains(text(),'Data Entry Form')]").click() //Xpath selector
    await page.getByText('Data Entry Form').click();//getbyText() method   
    
    //get by role: Property= name = visibletext,(value,aria-lable, aria-describedBy)attributes.   (A)tag always as a link tag
    await page.getByRole('textbox',{name:"Name"}).fill('Naveen')
    await page.locator('[for="country"]').selectOption('India')
    await page.goto("https://www.amazon.in/")
    await page.getByRole('searchbox',{name:'Search Amazon.in'}).fill('samsung')
    await page.getByRole('button',{name:'Open All Categories Menu'}).click()
    await page.getByRole('link',{name:"New Releases"}).click()//amazon
    
    //getbyplaceholder
    await page.goto("https://www.amazon.in/")
    await page.getByPlaceholder('Search Amazon.in').fill('Remote car')
     

    //getByTitle
    //await page.goto("https://www.flipkart.com/")
    //await page.getByTitle('Search for Products, Brands and More').click()

    //getbyteastid
    await page.goto("https://www.passthenote.com/auth/login")
    await page.getByTestId('ptn-login-password-input') .fill('1234') //attribute = data-testid="ptn-login-password-input"
    //await page.waitForTimeout(2000)//slow down 2 seconds
    
    //getbylable
    await page.getByLabel('Email').fill('suresh@gmail.com')//visible text
    await page.waitForTimeout(100)

    //getbyalttext : alt text means denote the image of text
    await page.goto("https://vinothqaacademy.com/")
    await page.getByAltText('Vinoth Tech Solutions')







    
    



    
})


