import {Locator,Page}  from "@playwright/test"

export class PractiseForm{
    readonly page:Page
    readonly inputFirstName:Locator
    readonly inputLastName:Locator
    readonly inputEmail:Locator
    readonly radioMale:Locator
    readonly inputMobNumber:Locator
    readonly inputDateBirth:Locator
    readonly inputSubject:Locator
    readonly checkboxSport:Locator
    readonly selectFileUpload:Locator
    readonly inputCurrentAdres:Locator
    readonly selectState:Locator
    readonly selectCity:Locator
    readonly btnSubmit:Locator
    readonly selectNCRstate:Locator
    readonly selectDelhiCity:Locator

    constructor(page:Page){
        this.page=page
        this.inputFirstName=page.getByPlaceholder("First Name")
        this.inputLastName=page.getByPlaceholder("Last Name")
        this.inputEmail=page.locator("#userEmail")
        this.radioMale=page.getByRole("radio",{name:"Male",exact:true})
        this.inputMobNumber=page.getByPlaceholder("Mobile Number")
        this.inputDateBirth=page.locator("#dateOfBirthInput")
        this.inputSubject=page.locator("#subjectsInput")
        this.checkboxSport=page.locator("#hobbies-checkbox-1")
        this.selectFileUpload=page.getByLabel("Select picture")
        this.inputCurrentAdres=page.getByPlaceholder("Current Address")
        this.selectState=page.locator("#state div").first()
        this.selectNCRstate=page.getByText("NCR")
        this.selectCity=page.locator("#react-select-4-input")
        this.selectDelhiCity=page.getByText("Delhi")
        this.btnSubmit=page.getByRole("button",{name:"Submit"})
    }
    
    async fillUpForm(firstname:string,lastname:string,email:string,gender:string,mobnumber:number,
        //DOB:string,
        subject:string,
        //path:string,
        adress:string,state:string,city:string
    ){
        await this.inputFirstName.fill(firstname)
        await this.inputLastName.fill(lastname)
        await this.inputEmail.fill(email)
        switch(gender){
            case "male":
            await this.radioMale.click()
            break;
            default:
                break;
        }
        await this.inputMobNumber.fill(mobnumber.toString().substring(0,10))
        //await this.inputDateBirth.fill(DOB)
        await this.inputSubject.fill(subject)
        await this.checkboxSport.click()
      //  await this.selectFileUpload.setInputFiles(path)
        await this.inputCurrentAdres.fill(adress)
        await this.selectState.click()
        switch(state){
            case 'NCR':
                await this.selectNCRstate.click()
        }
        
        await this.selectCity.click()
        switch(city){
            case 'Delhi':
                await this.selectDelhiCity.click()
        }
         await this.btnSubmit.click()
        
    }

}