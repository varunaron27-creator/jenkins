import {test, expect} from '@playwright/test'

test ("webtable", async({page})=>{
    await page.goto ("https://www.espncricinfo.com/records/most-matches-in-career-223375");
    const headers= await page.locator("//table/thead/tr").allTextContents();
    console.log(headers);
    let player_name= 'Kohli'
    const match_list= await page.locator(`//table/tbody/tr/td/descendant::span[contains(text(),'${player_name}')]`)
    console.log(match_list)
});







//table/tbody/tr/td/descendant::span[contains(text(),'Kohli')]/ancestor::tr/td[3]