import {test,expect} from "@playwright/test"
import {Basepage} from "../component/basepage"
import { Alerts } from "../page/DemoQAAlerts"

test.beforeEach(async({page})=>{
    await page.goto("https://demoqa.com/")
    await expect(page).toHaveTitle("demosite")
    await expect(page).toHaveURL(/demoqa.com/)
    const basePage=new Basepage(page)
    await basePage.openAlertPage()
})

test("verify alert",async({page})=>{
    const alert= new Alerts(page)
   await alert.getAlert()
   await alert.getTimeAlert()
   await alert.getConfirmAlert()
   await alert.getPrmotAlert()

})

