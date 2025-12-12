import {test, expect} from '@playwright/test'

test ("webtable2",async({page})=>{
    await page.goto("https://www.espncricinfo.com/records/most-matches-in-career-223375");
    await page.waitForSelector("table");
    const header=await page.locator("//table/thead/tr/td").allTextContents();
    const player_name= "Kohli"
    const player_played= "Mat"
    const matches=await header.indexOf(player_played)
    const vkohli_matches= await page.locator(`//table/tbody/tr/td/descendant::span[contains(text(),'${player_name}')]/ancestor::tr/td[${matches}]`)
    const played=await vkohli_matches.allTextContents()
    console.log(played)
})