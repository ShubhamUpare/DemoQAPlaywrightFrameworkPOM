import {test,expect} from "@playwright/test"
import { Basepage } from "../component/basepage"
import { PractiseForm } from "../page/DemoQaPractiseForm"
import {practiseForm} from "../testData/practiseForm.json"


test.beforeEach(async({page})=>{
    await page.goto("https://demoqa.com/")
    await expect(page).toHaveTitle("demosite")
    await expect(page).toHaveURL(/demoqa.com/)
})

test("add deatils in practise form",async({page})=>{
    const basepage=new Basepage(page)
    await basepage.openPractiseFormPage()
    const pratciseform= new PractiseForm(page)
    await expect(pratciseform.btnSubmit).toHaveText("Submit",{timeout:10000})
    await pratciseform.fillUpForm(practiseForm.firstname,practiseForm.lastname,practiseForm.email,practiseForm.gender,
        practiseForm.mobile,//practiseForm.dob,
        practiseForm.subject,//practiseForm.filepath,
        practiseForm.address,practiseForm.state,practiseForm.city
    )
})