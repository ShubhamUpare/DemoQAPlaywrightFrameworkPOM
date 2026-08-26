import {Locator,Page} from "@playwright/test"

export class Buttons{
    readonly page:Page
    readonly btndoubleclick:Locator
    readonly btnRightClick:Locator
    readonly btnClickMe:Locator
    readonly textdblClick:Locator
    readonly textRightClick:Locator
    readonly textLeftClick:Locator

    constructor(page:Page){
        this.page=page
        this.btndoubleclick=page.getByRole("button",{name: "Double Click Me"})
        this.btnRightClick=page.getByRole("button",{name: "Right Click Me"})
        this.btnClickMe=page.getByText("Click Me",{exact:true})
        this.textRightClick=page.locator("#rightClickMessage")
        this.textdblClick=page.locator("#doubleClickMessage")
        this.textLeftClick=page.locator("#dynamicClickMessage")
    }

    async clickDbl(){
       await this.btndoubleclick.dblclick({force:true})
    }

    async clickright(){
       await this.btnRightClick.click({button:"right",force:true})
    }

    async clickme(){
       await this.btnClickMe.click({button:"left"})
    }
}