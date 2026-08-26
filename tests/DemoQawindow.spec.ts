import {test,expect} from "@playwright/test"
import {Basepage} from "../component/basepage.ts"
import { BrowserWindow } from "../page/DemoQawindow.ts"

test.beforeEach(async({page})=>{
    await page.goto("https://demoqa.com/")
    await expect(page).toHaveTitle("demosite")
    await expect(page).toHaveURL(/demoqa.com/)
    const basepage=new Basepage(page)
    await basepage.openWindowPage()
})

test("verify new Tab",async({page})=>{
    const browserWindow = new BrowserWindow(page)
    await expect(browserWindow.btnNewTab).toBeVisible()
    const newpage= await browserWindow.newPage()
    expect(newpage).toHaveURL(/sample/)
})

test("verify new Window",async({page})=>{
    const browserWindow = new BrowserWindow(page)
    await expect(browserWindow.btnNewTab).toBeVisible()
    const newWindow=await browserWindow.newWindow()
    expect(newWindow).toHaveURL(/sample/)
})

test("verify new window message",async({page})=>{
    const browserWindowmsg = new BrowserWindow(page)
    await expect(browserWindowmsg.btnNewTab).toBeVisible()
    const newWindowmsg=await browserWindowmsg.newWindowMessage()
    expect(newWindowmsg.locator("body")).toHaveText(/Knowledge increases by sharing but not by saving/)
})