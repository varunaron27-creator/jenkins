import {test, expect} from '@playwright/test'

test ("myntra", async({page})=>{
    await page.goto("https://www.myntra.com/");
    const kids= await page.locator("//a[text()='Kids' and @data-group='kids']")
    await kids.hover();
    const tshirt= await page.locator("(//a[text()='T-Shirts'])[2]")
    await tshirt.click();
    await page.waitForTimeout(3000);
    const product_count= await page.locator("//li[@class='product-base']")
    const product= await product_count.count();
    console.log(product);
    const price= await page.locator("//li[@class='product-base']/descendant::div[@class='product-price']//span[@class='product-discountedPrice' or (text() and not (@class))]")
    const total_price= await price.allTextContents();
    console.log(total_price);

    let mini_price= total_price[0];
    for(let i=0; i<total_price.length;i++)
        if(total_price[i]<mini_price){
            mini_price=total_price[i]
        }
        mini_price = mini_price.replace("Rs.","").trim()
console.log("minimumprice",);
    
    const product_name= await page.locator(`//span[text()='${mini_price}']//ancestor::div[@class='product-price']//preceding-sibling::h3[@class='product-brand']`)
    const tshirt_name= await product_name.allTextContents()
    console.log(tshirt_name);    

})

   
//li[@class='product-base']/descendant::div[@class='product-price']//span[@class='product-discountedPrice' and text()='450' or (text()='450' and not (@class))]
//`//li[@class='product-base']/descendant::div[@class='product-price']//span[@class='product-discountedPrice' and text()='${mini_price}' or (text()='${mini_price}' and not (@class))]/ancestor::div[@class='product-price']/preceding-sibling::h3`