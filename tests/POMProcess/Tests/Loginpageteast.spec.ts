import { test,expect } from "@playwright/test"
import { Homepage } from "../Pages/Hompage"     
import { Loginpage } from "../Pages/Loginpage"

let home : Homepage    ///Declaraction

let login : Loginpage

test.setTimeout(60000);


test.beforeEach(async({page})=>{
    
     home = new Homepage(page)    // object  and intilization
     login = new Loginpage (page)

    await home.gotoHomepage()
    await home.clicksignupLoginBtn()

})

test('Vaild login teast',async({page})=>{

    await login.loginAs("newtesting@gmail.com","newtesting@123") //Action
     
    await expect(login.loggedUser).toBeVisible()               //verification
     await expect(page).toHaveURL('https://www.automationexercise.com')
})


test('invalid',async({page})=>{

    await login.loginAs("worngn@gmail.com","worng@123")

    await expect(login.ErrorMsg).toBeVisible()
   
})

test('empty',async({page})=>{
    await login.loginAs("","")

    await expect(page).toHaveURL('https://www.automationexercise.com/login')
    expect(await login.loggedUser.isVisible()).toBeFalsy()
})
