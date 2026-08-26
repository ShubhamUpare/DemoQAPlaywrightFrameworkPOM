import {test, expect} from "@playwright/test"
import { Basepage } from "../component/basepage"
import { Links } from "../page/DemoQaLinks"

test.beforeEach(async({page})=>{
    await page.goto("https://demoqa.com/")
    await expect(page).toHaveTitle("demosite")
    await expect(page).toHaveURL(/demoqa.com/)
    const basepage = new Basepage(page)
    await basepage.openLinks()
})

test("verify new tab Home",async({page})=>{
    const link= new Links(page)
    const newtabHome=await link.getNewTabHome()
    expect( newtabHome).toHaveURL("https://demoqa.com/")
    await newtabHome.getByText("Elements").click() 

})

test("verify api created",async({page})=>{
    const link= new Links(page)
    const responsePromise=page.waitForResponse(response=>response.url().includes("/created") && response.status()===201)
    await link.VerifyApiCreated()
    const response= await responsePromise
    expect(response.status()).toBe(201)
    expect(response.ok()).toBeTruthy()

})