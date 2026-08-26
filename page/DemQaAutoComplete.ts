import { Locator,Page } from "playwright/test";

export class AutoComplete{

        readonly page:Page
        readonly inputMultiplecolor:Locator
        readonly inputSinglecolor:Locator
        readonly optionfirstcolor:Locator
        readonly selectedcolor1:Locator
        readonly selectedcolor2:Locator

        constructor(page:Page){
            this.page=page
            this.inputMultiplecolor=page.locator("#autoCompleteMultipleInput")
            this.inputSinglecolor=page.locator("#autoCompleteSingleInput")
            this.optionfirstcolor=page.locator(".auto-complete__option")
            this.selectedcolor1=page.locator(".auto-complete__multi-value").first()
            this.selectedcolor2=page.locator(".auto-complete__multi-value").first()

        }

        async SelectMultiplecolor(color1:string,color2:string){
            await this.inputMultiplecolor.fill(color1)
            await this.optionfirstcolor.click()
            await this.inputMultiplecolor.fill(color2)
            await this.optionfirstcolor.click()
        }

        async SelectSinglecolor(color:string){
            await this.inputSinglecolor.fill(color)
            await this.optionfirstcolor.click()
        }

}