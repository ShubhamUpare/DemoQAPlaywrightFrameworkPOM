import{test, Locator, Page} from "@playwright/test"

export class CheckBox{
    readonly page:Page
    readonly homeExpandIcon:Locator
    readonly HomeCheckBox:Locator

    constructor(page:Page){
        this.page=page
        this.homeExpandIcon=page.locator(".rc-tree-switcher")
        this.HomeCheckBox=page.locator("[aria-label='Select Home']")
    }

    async expandHome(){
        this.homeExpandIcon.click()
    }

    async clickHomeCheckbox(){
        this.HomeCheckBox.click()
    }



}