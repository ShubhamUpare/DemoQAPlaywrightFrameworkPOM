import { Locator , Page} from "@playwright/test";

export class BrowserWindow{
    readonly page:Page
    readonly btnNewTab:Locator
    readonly btnNewWindow:Locator
    readonly btnNewWindowMsg:Locator

    constructor(page:Page){
        this.page=page
        this.btnNewTab=page.getByRole("button",{name:"New Tab"})
        this.btnNewWindow=page.getByRole("button",{name:"New Window",exact:true})
        this.btnNewWindowMsg=page.getByRole("button",{name:"New Window Message"})
    }

    async newPage(){
        const pagePromise= this.page.context().waitForEvent("page")
        await this.btnNewTab.click()
        const newpage=await pagePromise
        await newpage.waitForLoadState()
        return newpage
    }

    async newWindow(){
        const windowpromise=this.page.waitForEvent("popup")
        await this.btnNewWindow.click()
        const newWindow=await windowpromise
        await newWindow.waitForLoadState()
        return newWindow;
      }

    async newWindowMessage(){
        const windowmsgpromise=this.page.waitForEvent("popup")
        await this.btnNewWindowMsg.click()
        const newWindowmsg=await windowmsgpromise
        await newWindowmsg.waitForLoadState()
        return newWindowmsg;
    }
}