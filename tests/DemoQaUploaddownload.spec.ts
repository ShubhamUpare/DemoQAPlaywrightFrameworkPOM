import {test,expect} from "@playwright/test"
import { Basepage } from "../component/basepage"
import { UploadAndDownload } from "../page/DemoQaUploaddownload"
//import fs from "fs/promise"


test.beforeEach(async({page})=>{
    await page.goto("https://demoqa.com/")
    await expect(page).toHaveTitle("demosite")
    await expect(page).toHaveURL(/demoqa.com/)
})

test("verify download",async({page})=>{
    const basepage=new Basepage(page)
    await basepage.openUploaddownlaodpage()
    const download= new UploadAndDownload(page)
    const downlaodedfile = await download.Download()
    await downlaodedfile.saveAs("../testData/" +downlaodedfile.suggestedFilename())
    await page.waitForTimeout(2000)
})