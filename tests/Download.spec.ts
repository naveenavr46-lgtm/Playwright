import {test,Expect} from '@playwright/test'


test('Download file',async({page})=>{
    await page.goto("https://letcode.in/file")


    //Start listen/wait for the download event  //a download event going happen so 
    const downloadpromise = page.waitForEvent('download') // Promise wait for the downloadevent
    

    await page.locator('#xls').click() //click the download

    //capture the event
    const downloadfile = await downloadpromise

    await downloadfile.saveAs(`downlodfile/`+ downloadfile.suggestedFilename()) // this save the download the file menction path
    
     const path = await downloadfile.path() //this save the download file themprovery
      console.log(path)


    
})

//Promise ==> A repersentation an asynchronus operartion they may complete in future 

//downloadpromise ===> store the promise 