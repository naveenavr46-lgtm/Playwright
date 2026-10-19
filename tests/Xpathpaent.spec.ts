import test from "playwright/test";


test('Google Lanch', async({page})=>{
    await page.goto("https://www.amazon.in/");

    //using child to find out paranet
     await page.locator("//option[text() ='All Categories']/parent::select").click()

    //using parent to find out child
    //await page.locator("//select[@id='searchDropdownBox']/child::option[1]").click()
    await page.locator('#searchDropdownBox').selectOption({index: 0})

    //find the Ancestor:means (grant parent)  using Descentant : (grant child)

    await page.locator("//option[text()='Amazon Devices']/ancestor::form") //pick grant parant ("amzon A    ll")

    //find the descendant (grand chid) using Ancestor (grant parent)
    
    await page.locator("//form[@id='nav-search-bar-form']/descendant::select")

    //option[text()='All Categories']/following-sibling::option : get all family related to family below


    

    

})