import {test,expect} from "@playwright/test"
import {Basepage} from "../component/basepage"
import { AutoComplete } from "../page/DemQaAutoComplete"

test.beforeEach(async({page})=>{
    await page.goto("https://demoqa.com/")
    await expect(page).toHaveTitle("demosite")
    await expect(page).toHaveURL(/demoqa.com/)
    const basePage=new Basepage(page)
    await basePage.openAutoCompletePage()
})

test("verify Auto Complete",async({page})=>{
    const autocomplete= new AutoComplete(page)
    await autocomplete.SelectMultiplecolor("green","purple")
    await expect(autocomplete.selectedcolor1).toHaveText("Green")
    await autocomplete.SelectSinglecolor("red")
})