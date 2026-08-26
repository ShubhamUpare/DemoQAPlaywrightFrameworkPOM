import {test,expect} from "@playwright/test"
import {Basepage} from "../component/basepage"
import {Nestedframes} from "../page/DemoQaFrameNestedFrame"

test.beforeEach(async({page})=>{
    await page.goto("https://demoqa.com/")
    await expect(page).toHaveTitle("demosite")
    await expect(page).toHaveURL(/demoqa.com/)
    
})

test("verify frame switch",async({page})=>{
    const basePage=new Basepage(page)
    await basePage.pageFrames()
    const frames=new Nestedframes(page)
    expect(frames.frame1msg).toBeVisible()
    await frames.frameswitch()
    await basePage.pageNestedFrames()
    await frames.nestedFrameSwitch()

    
})