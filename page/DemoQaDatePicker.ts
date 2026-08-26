import { Locator,Page } from "playwright/test";

export class DatePicker{
    readonly page:Page
    readonly inputDatePicker:Locator
    readonly currentMonthYear:Locator
    readonly btnNextMonth:Locator
    readonly calenderDate:Locator
    

    constructor(page:Page){
        this.page=page
        this.inputDatePicker=page.locator("#datePickerMonthYearInput")
        this.currentMonthYear=page.locator(".react-datepicker__current-month")
        this.btnNextMonth=page.getByRole("button",{name:"Next Month"})
        this.calenderDate=page.locator('.react-datepicker__month div div')

    }

    async Datepicker(date:string,month:string,year:string){
        
        await this.inputDatePicker.click()
        
        let result=true;
        let dateResult=true
        while(result){
        const textDate=await this.currentMonthYear.textContent()
        console.log( textDate +` ${month} ${year}`)
        if(textDate==`${month} ${year}`){
            result=false
        await this.page.getByText(date,{exact:true}).click()
                
        }else{
            await this.btnNextMonth.click()
        }
        }
        console.log(await this.inputDatePicker.inputValue())
    }



}