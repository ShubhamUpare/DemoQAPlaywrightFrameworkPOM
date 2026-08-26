import { Locator,Page } from "@playwright/test";

export class UploadAndDownload{

    readonly page:Page
    readonly btnDownload:Locator
    readonly inputUpload:Locator

    constructor(page:Page){
        this.page=page
        this.btnDownload=page.getByRole("button",{name:"Download"})
        this.inputUpload=page.getByRole("button",{name:"Choose File"})
    }

    async Download(){
        const downloadPromise= this.page.waitForEvent("download")
        await this.btnDownload.click()
        const downlaod = await downloadPromise
        return downlaod
    }



}