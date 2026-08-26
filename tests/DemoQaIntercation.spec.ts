import {test,expect} from "@playwright/test"
import { Basepage } from "../component/basepage"
import { Intercation } from "../page/DemoQaIntercation"

test.beforeEach(async({page})=>{
    await page.goto("https://demoqa.com/")
    await expect(page).toHaveTitle("demosite")
    await expect(page).toHaveURL(/demoqa.com/)
    
})

test("verify sortable",async({page})=>{
    const basePage=new Basepage(page)
    await basePage.openSortable()
    const intercation = new Intercation(page)
    await intercation.sortListItem()
    await intercation.sortGridItem()

})
test("verify resizable",async({page})=>{
    const basePage=new Basepage(page)
    await basePage.openResizable()
    const intercation = new Intercation(page)
    await intercation.resizable()

})

test("verify DragandDrop",async({page})=>{
    const basePage=new Basepage(page)
    await basePage.openDroppable()
    const intercation = new Intercation(page)
    await intercation.simpledragAndDrop()

})
