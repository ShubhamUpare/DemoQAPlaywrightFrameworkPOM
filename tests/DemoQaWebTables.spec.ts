import {expect, test} from "@playwright/test"
import { Basepage } from "../component/basepage"
import {DemoQaWebTables} from "../page/DemoQaWebTables"

test.beforeEach(async({page})=>{
    await page.goto("https://demoqa.com/")
    await expect(page).toHaveURL(/demoqa.com/)
   
})

test("Update age",async({page})=>{
    const basepage=new Basepage(page)
    basepage.openWebTables()
    await expect(page).toHaveURL(/webtables/)
    const demoqawebtables=new DemoQaWebTables(page)
    demoqawebtables.updateAge("Alden")

})