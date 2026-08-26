import { errors, Locator,Page } from "playwright";
import { expect } from "playwright/test";

export class Slider{
    readonly page:Page
    readonly slider:Locator
    readonly sliderValue:Locator
    readonly PercentageBar:Locator
    readonly btnStart:Locator
    readonly btnStop:Locator
    readonly btnreset:Locator
    readonly btnHoverToseeMe:Locator
    readonly tooltiptexthovertoseemebtn:Locator
    readonly drpdwncar:Locator
    
    constructor(page:Page){
        this.page=page
        this.slider=page.locator(".range-slider")
        this.sliderValue=page.locator("#sliderValue")
        this.PercentageBar=page.locator(".progress-bar")
        this.btnStart=page.getByRole("button",{name:"Start"})
        this.btnStop=page.getByRole("button",{name:"Stop"})
        this.btnreset=page.getByRole("button",{name:"Reset"})
        this.btnHoverToseeMe=page.getByRole("button",{name:"Hover me to see"})
        this.tooltiptexthovertoseemebtn=page.locator(".tooltip-inner")
        this.drpdwncar=page.locator("#cars")

    }

    async sliderslide(range:number){
        await this.slider.scrollIntoViewIfNeeded()
        const bbValue=await this.slider.boundingBox()
        const slidercurrentval=await this.sliderValue.inputValue()
        console.log(await this.slider.boundingBox())
        if(!bbValue){
            throw new Error("not find dimension")
        }
        const x=bbValue.x
        const y=bbValue.y
        await this.page.mouse.move(x+(bbValue.width*parseFloat(slidercurrentval)/100),y+bbValue.height/2)
        await this.page.mouse.down()
        await this.page.mouse.move(x+(bbValue.width*range/100),y+bbValue.height/2,{steps:20})
        await this.page.mouse.up()
        console.log(await this.slider.boundingBox())
        console.log(await this.sliderValue.inputValue());
    }

    async progressBar(range:number){
        await expect(this.btnStart).toBeVisible()
        expect(await this.PercentageBar.textContent()).toBe("0%")
        await this.btnStart.click()
        await this.btnStop.click()
        await this.btnStart.click()
        await this.page.waitForTimeout(3000)
        await expect(this.btnreset).toBeVisible({timeout:10000})
        expect(await this.PercentageBar.textContent()).toBe("100%")
    }

    async toolTip(){
        await this.btnHoverToseeMe.hover()
        const texthovermsg = await this.tooltiptexthovertoseemebtn.textContent()
        console.log(texthovermsg)
    }

    async SelectMenu(){
        await this.drpdwncar.selectOption(["saab","volvo"])
    }



        
}