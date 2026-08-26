import {test,expect} from "@playwright/test"
import {Basepage} from "../component/basepage"
import {Nestedframes} from "../page/DemoQaFrameNestedFrame"
import { ModelDialog } from "../page/DemoQaModelDialog"

test.beforeEach(async({page})=>{
    await page.goto("https://demoqa.com/")
    await expect(page).toHaveTitle("demosite")
    await expect(page).toHaveURL(/demoqa.com/)
    const basepage=new Basepage(page)
    await basepage.pageModelDialog()
})

test("Verify Model Dialog",async({page})=>{
    const modeldialog=new ModelDialog(page)
    await modeldialog.openSmallmodel()
    await modeldialog.openLargeModel()
})