import { test,expect } from "@playwright/test"
import {Basepage} from "../component/basepage.ts"
import {DatePicker} from "../page/DemoQaDatePicker.ts"

test.beforeEach(async({page})=>{
    await page.goto("https://demoqa.com/")
    await expect(page).toHaveTitle("demosite")
    await expect(page).toHaveURL(/demoqa.com/)
    const basePage=new Basepage(page)
    await basePage.openDatePickerPage()
})

test("verify Date Picker",async({page})=>{
    const datebpicker= new DatePicker(page)
    await datebpicker.Datepicker("20","March","2027")
})