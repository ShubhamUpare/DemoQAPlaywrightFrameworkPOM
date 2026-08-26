import {Locator,Page} from "@playwright/test"

export class ModelDialog{
    readonly page:Page
    readonly btnSmallModel:Locator
    readonly btnLargeModel:Locator
    readonly btnclose:Locator

    constructor(page:Page){
        this.page=page
        this.btnSmallModel=page.getByText("Small modal")
        this.btnLargeModel=page.getByText("Large modal")
        this.btnclose=page.getByText("Close")

    }

    async openSmallmodel(){
        await this.btnSmallModel.click()
        await this.btnclose.click()
    }

    async openLargeModel(){
        await this.btnLargeModel.click()
        await this.btnclose.click()
    }


}