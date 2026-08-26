import {test,expect} from "@playwright/test"
import { Basepage } from "../component/basepage"
import { Buttons } from "../page/DemoQaButtons"

test.beforeEach(async({page})=>{
    await page.goto("https://demoqa.com/")
    await expect(page).toHaveTitle("demosite")
    await expect(page).toHaveURL(/demoqa.com/)
})

test("verify btn",async({page})=>{
    const basePage=new Basepage(page)
    const buttonsPage=new Buttons(page)
    basePage.openButtonsPage()
    await expect(buttonsPage.btndoubleclick).toBeVisible()
    buttonsPage.clickDbl()
    expect(buttonsPage.textdblClick).toHaveText("You have done a double click")
    buttonsPage.clickright()
    expect(buttonsPage.textRightClick).toHaveText("You have done a right click")
    buttonsPage.clickme()
    expect(buttonsPage.textLeftClick).toHaveText("You have done a dynamic click")

})