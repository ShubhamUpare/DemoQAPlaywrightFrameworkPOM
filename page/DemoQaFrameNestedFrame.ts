import {FrameLocator,Locator,Page} from "@playwright/test"

export class Nestedframes{
    readonly page:Page
    readonly frameOne:FrameLocator
    readonly frameTwo:FrameLocator;
    readonly frame1msg:Locator
    readonly frame2msg:Locator
    readonly framechild:FrameLocator
    readonly framechildmsg:Locator

    constructor(page:Page){
        this.page=page
        this.frameOne=page.frameLocator("#frame1")
        this.frameTwo=page.frameLocator("#frame2")
        this.frame1msg=this.frameOne.locator("#sampleHeading")
        this.frame2msg=this.frameTwo.locator("#sampleHeading")
        this.framechild=this.frameOne.frameLocator('[srcdoc="<p>Child Iframe</p>"]')
        this.framechildmsg=this.framechild.getByText("Child Iframe")

    }

    async frameswitch(){
        console.log(await this.frame1msg.isVisible())
        console.log(await this.frame2msg.isVisible())
    }

    async nestedFrameSwitch(){
        console.log(await this.framechildmsg.textContent())
    }

}