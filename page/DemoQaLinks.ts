import { Locator,Page } from "playwright"

export class Links{
    readonly page:Page
    readonly linkHome:Locator
    readonly linkCreated:Locator

    constructor(page:Page){
        this.page=page
        this.linkHome=page.getByRole("link",{name:"Home",exact:true})
        this.linkCreated=page.getByRole("link",{name:"Created"})

    }

    async getNewTabHome(){
        const pagePromise= this.page.context().waitForEvent("page")
        await this.linkHome.click()
        const newpage= await pagePromise
        await newpage.waitForLoadState()
        return newpage
    }

    async VerifyApiCreated(){
        await this.linkCreated.click()
    }


}