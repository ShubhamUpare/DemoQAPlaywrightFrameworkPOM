import {expect, Locator, Page} from "@playwright/test"

export class DemoQaWebTables{
    readonly page:Page
    readonly tableHead:Locator
    readonly tabelBody:Locator
    readonly formAge:Locator
    readonly btnSubmit:Locator
    readonly textRegistrationForm:Locator

    constructor(page:Page){
        this.page=page
        this.tableHead=page.locator("table head")
        this.tabelBody=page.locator("table tbody")
        this.formAge = page.getByRole("textbox",{name:"Age"})
        this.btnSubmit=page.getByRole("button",{name:"Submit"})
        this.textRegistrationForm=page.locator("#registration-form-modal")
    }

    async updateAge(name:String){
       const tableRows=await this.tabelBody.locator("tr").all()

       for(let row of tableRows){
            const textName=await row.locator("td").nth(0).textContent()
            console.log(textName)
            if(textName == name){
                await expect(row.locator("td [title='Edit']")).toBeVisible()
                await row.locator("td [title='Edit']").click()
                await expect(this.textRegistrationForm).toHaveText("Registration Form")
                await this.formAge.fill("55") 
                await this.btnSubmit.click()
                expect(row.locator("td").nth(2)).toHaveText("55") 
                break;    
            }

       }
    }




}