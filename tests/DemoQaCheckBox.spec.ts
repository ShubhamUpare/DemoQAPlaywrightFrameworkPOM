import{test, expect} from "@playwright/test"
import { Basepage } from "../component/basepage"
import { CheckBox } from "../page/DemoQaCheckBox"

test.beforeEach(async({page})=>{
    await page.goto("https://demoqa.com/")
    await expect(page).toHaveTitle("demosite")
    await expect(page).toHaveURL(/demoqa.com/)
    

})

test("verify check boxes",async ({page})=>{
    const basepage=new Basepage(page)
    basepage.openCheckBoxPage()
    await expect(page).toHaveURL(/checkbox/)
    const checkbox= new CheckBox(page)
    checkbox.expandHome()
    checkbox.clickHomeCheckbox()
    expect(checkbox.HomeCheckBox.isChecked()).toBeTruthy()

})