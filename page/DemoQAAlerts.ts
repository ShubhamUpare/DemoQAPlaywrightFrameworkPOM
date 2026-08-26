import { expect, Locator,Page } from "@playwright/test";

export class Alerts{

    readonly page:Page
    readonly btnAlert:Locator
    readonly btnTimeAlert:Locator
    readonly btnConfirmAlert:Locator
    readonly BtnPromptAlert:Locator

    constructor(page:Page){
        this.page=page
        this.btnAlert=page.locator("#alertButton")
        this.btnTimeAlert=page.locator("#timerAlertButton")
        this.btnConfirmAlert=page.locator("#confirmButton")
        this.BtnPromptAlert=page.locator("#promtButton")
    }

    async getAlert(){
        this.page.once('dialog',async dialog=>{
            console.log(dialog.type())
            expect(dialog.type()).toBe('alert')
            await dialog.accept()
        })
        await this.btnAlert.click()
    } 

    async getTimeAlert(){ 
        this.page.once('dialog',async dialog=>{
            console.log(dialog.type())
            expect(dialog.type()).toBe('alert')
            await dialog.accept()
        })
        await this.btnAlert.click()

    }

    async getConfirmAlert(){
        this.page.once('dialog',async dialog=>{
            console.log(dialog.type())
            expect(dialog.type()).toBe('confirm')
            await dialog.accept()
        })
        
        await this.btnConfirmAlert.click()
    }

    async getPrmotAlert(){
        this.page.once('dialog',async dialog=>{
            console.log(dialog.type())
            expect(dialog.type()).toBe('prompt')
            await dialog.accept("shubham")
        })
        await this.BtnPromptAlert.click()
    }
}