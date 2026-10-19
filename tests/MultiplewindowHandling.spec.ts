import{test,expect,Page} from '@playwright/test'


test('MultipleWindowHandling',async({page,context})=>{
    await page.goto('https://letcode.in/window')

    await Promise.all([
        context.waitForEvent('page'),     // wait for page load 2 page meane add this based on page count
        context.waitForEvent('page'),
        page.locator('#multi').click()
    ])

    let alertpage: Page | undefined
    let dropDownpage: Page | undefined
    console.log(typeof('Page'))

    for(let p of context.pages())
    {
        await page.waitForLoadState('load')
        if(p.url().includes('/alert'))
        {
            alertpage = p
            await alertpage.bringToFront()
            console.log(alertpage.title())
            await alertpage.getByText('Contact').first().click()
            await alertpage.waitForTimeout(3000)
            

        }
        if(p.url().includes('/dropdowns'))
        {
            dropDownpage = p
            await dropDownpage.bringToFront()
            console.log(dropDownpage.title())
            await dropDownpage.locator('#fruits').selectOption({label:'Apple'})
            await dropDownpage.waitForTimeout(3000)
           


        }

    }

    await page.locator('#multi').click()
})












//page access tha browser represeant the single tab 

//context manage Multiple tabs

//Page its a interface in Playwrigth that defines the Properties and Methods a available a browser tab


//goto 
//loacator
//screenshot...etc


//page=-->> acces the url 

//Page=-->>intrface object

