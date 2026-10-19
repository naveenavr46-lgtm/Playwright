import{test} from '@playwright/test';

test('Css selector', async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator('#twotabsearchtextbox').fill('iphone') //id selector (#)
    await page.locator('#nav-search-submit-button').click()
    await page.locator('.nav-search-field').click()    //class selector (.)
    await page.locator('.nav-input.nav-progressive-attribute')

    await page. goto("https://testautomationpractice.blogspot.com/")
    await page.locator('[placeholder="Enter Name"]').fill('Naveen') //other attribute selector [attribute = 'value']
    await page.locator('[placeholder="Enter Phone"]').fill('9080413151')
    
    await page.locator('div[aria-label="A chart."]') // menction tag name and attribute selector
    await page.locator('[maxlength="25"][placeholder="Enter EMail"]').fill('Naveen.avr') //multiple attribute selector useing attribute
    await page.locator('.form-control#name')//multiple attribute selector useing class and id
    
    await page.locator('textarea').fill('NO:chinarajnager,Karayanchavadi') // tag name selector
    await page.locator('input').first().fill('Ramesh') // index based method first()
    await page.locator('input').nth(0).fill('gmail') // index based method nth(index value = 0,1,2)
   
    await page.locator('[id*="male"][value="male"]').click() //contains selector (*)
    await page.locator('[value^="female"]').click() //startswith selector (^)
    await page.locator('[id$="sunday"]').click() //endswith selector ($)
    await page.goto("https://www.amazon.in/")

    await page.locator('.nav-fill .nav-search-field input').fill('0') //Descentant Selector (grand parent, parent, child) for all things use --> space
    await page.locator('.nav-fill > .nav-search-field').click() //Direct Child ==> ">" use greater than symbol
    await page.locator('label[for="twotabsearchtextbox"]+input').click() //Adjecent Sibling ==>  sibling only shown)    
    await page. goto("https://testautomationpractice.blogspot.com/")
    await page.locator('.form-group label+input').nth(0).click() //Adjecent Sibling ==>  sibling only shown)
    await page.goto("https://www.amazon.in/")

    await page.locator('[value="search-alias=alexa-skills"]~option').count() //Genral Sibling ==> "~" (get all sibling)
    await page.locator('[title="Search in"] > option:nth-child(7)').count()  //nth-child(index)
    await page.locator('[title="Search in"] > option:first-child').count()  //first-child
    await page.locator('[title="Search in"] > option:last-child').count() //last-child
    await page.locator('[title="Search in"] > option:nth-child(4)').count()  //nth-child(index)

})













//CSS Selector
//1. id --> #
//2. class --> .
//3. other attributes --> [attribute = 'value']
//4. multiple attributes --> [attribute = 'value'][attribute = 'value'] or .className#id
//5. tag name --> 'tagname' 
//6. index based methods --> first(), last(), nth() 0,1,2,3,4
//7. contains --> *
//6. startswith --> ^
//8. endswith ---> $
//9. with tag name --> input#twotabsearchtextbox,  textarea.nav-input.nav-progressive-attribute\
//10. Descentant Selector (grant parent, parent, child) for all things use --> space ==> .nav-fill .nav-search-field input  #login_form [aria-label="Log in"]
//11. Direct Child ==> ">" use greater than symbol ==> .nav-fill > .nav-search-field 
//12. Adjecent Sibling ==> "+" (only next sibling only shown) ==> [value="search-alias=alexa-skills"] + option
//13. Genral Sibling ==> "~" (get all sibling)
//14. nth-child(index) ==> [title="Search in"]>option:nth-child(7)
//15. first-child ==> [title="Search in"]>option:first-child
//16. last-child ==> [title="Search in"]>option:last-child


// <div >
//     <h2>Login</h2>
//     <p>Error</p>       h2 + p //Error
//     <p>Invalid</p>     h2 ~ p //Error and  Invalid
//     <span>Help</span>  h2 ~ p
// </div>