import{expect, test} from "@playwright/test"
import { Basepage } from "../component/basepage"
import { Textbox } from "../page/Demoqatextbox"
import {userdata} from "../testData/userData.json"

test.beforeEach(async({page})=>{
    await page.goto("https://demoqa.com/")
    await expect(page).toHaveTitle("demosite")
    await expect(page).toHaveURL(/demoqa.com/)

})

test("verify text box",async({page})=>{
    const basepage = new Basepage(page)
    const textboxpage= new Textbox(page)
    await basepage.openTextBoxpage()
    await expect(page).toHaveURL(/text-box/)
    expect(textboxpage.headertextbox).toHaveText("Text Box")
    await textboxpage.fillUpBox()
    await expect(textboxpage.textname).toContainText(userdata.fullname)
    await expect(textboxpage.textemail).toContainText(userdata.email)
    await expect(textboxpage.textCorrsAddress).toContainText(userdata.currentAddress)
    await expect(textboxpage.textPermtAdress).toContainText(userdata.permanantAddress)
})