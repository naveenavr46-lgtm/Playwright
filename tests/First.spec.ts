
import {test} from '@playwright/test';

test('Google Lanch', async({page})=>{
    await page.goto('https://www.google.com/');

})