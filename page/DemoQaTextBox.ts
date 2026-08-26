import {Locator, Page} from "@playwright/test"
import {userdata} from "../testData/userData.json"


export class Textbox{
    readonly page:Page
    readonly headertextbox:Locator
    readonly fullname:Locator
    readonly email:Locator
    readonly currentAdress:Locator
    readonly PermanentAdress:Locator
    readonly submit:Locator
    readonly textname:Locator
    readonly textemail:Locator
    readonly textCorrsAddress:Locator
    readonly textPermtAdress:Locator

    constructor(page:Page){
        this.page=page
        this.headertextbox=page.getByRole("heading",{name:"Text Box"})
        this.fullname=page.getByPlaceholder("Full Name")
        this.email=page.locator("#userEmail")
        this.currentAdress=page.locator("#currentAddress")
        this.PermanentAdress=page.locator("#permanentAddress")
        this.submit=page.getByRole("button",{name:"Submit"})
        this.textname=page.locator("#name")
        this.textemail=page.locator("#email")
        this.textCorrsAddress=page.locator("p#currentAddress")
        this.textPermtAdress=page.locator("p#permanentAddress")

    }

    async fillUpBox(){
        await this.fullname.fill(userdata.fullname)
        await this.email.fill(userdata.email)
        await this.currentAdress.fill(userdata.currentAddress)
        await this.PermanentAdress.fill(userdata.permanantAddress)
        await this.submit.click()
    }

}