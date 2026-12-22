import{test} from '../tests/amzon searchfixture text.spec'

import { expect } from '@playwright/test'


test('test case',async({search})=>{

    await expect(search).toHaveURL(/Toy/)
})

test('test2',async({search})=> {

    const searchbox =  search .locator('.a-color-state.a-text-bold')

    await expect(searchbox).toContainText('Toy')

})

test('test3 verify the titele in amzon',async({search})=>{

    expect(search).toHaveTitle('Amazon.in : Toy')
})