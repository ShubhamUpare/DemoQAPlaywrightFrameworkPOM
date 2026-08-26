import {test,expect} from "@playwright/test"
import {Basepage} from "../component/basepage"
import { Alerts } from "../page/DemoQAAlerts"
import { Slider } from "../page/DemoQaSlider"

test.beforeEach(async({page})=>{
    await page.goto("https://demoqa.com/")
    await expect(page).toHaveTitle("demosite")
    await expect(page).toHaveURL(/demoqa.com/)
    
})

test("verify slider",async({page})=>{
    const basePage=new Basepage(page)
    await basePage.openSliderPage()
    const slider= new Slider(page)
    await slider.sliderslide(7)
})

test("progress bar",async({page})=>{
const basePage=new Basepage(page)
    await basePage.openProgressBarPage()
    const progessbar=new Slider(page)
    await progessbar.progressBar(40)

})

test("Tool Tip",async({page})=>{
const basePage=new Basepage(page)
    await basePage.openToolTipsPage()
    const progessbar=new Slider(page)
    await progessbar.toolTip()
})

test("select menu",async({page})=>{
const basePage=new Basepage(page)
    await basePage.openSelectMenuPage()
    const SelectMenu=new Slider(page)
    await SelectMenu.SelectMenu()
})