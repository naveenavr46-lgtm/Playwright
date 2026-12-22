import{test as base} from'@playwright/test'
import { Page } from '@playwright/test'


type myfixture = {
    login : Page
}

export const test = base.extend<myfixture>({
    login: async({page},use)=>{
      await page.goto("https://www.saucedemo.com/")
      await page.locator('[placeholder="Username"]').fill('standard_user')
      await page.locator('#password').fill('secret_sauce')
      await page.locator('[name="login-button"]').click()

        await use(page)  // playwright make this page available to my test
    }
})