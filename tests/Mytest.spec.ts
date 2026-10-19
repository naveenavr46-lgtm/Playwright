
import {test} from '@playwright/test';


test('Google Lanch', async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/login');

})