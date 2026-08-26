
import {test,Locator, Page} from "@playwright/test"


export class Basepage {
    readonly page:Page
    readonly elementbtn:Locator
    readonly textboxbutton:Locator
    readonly linkCheckbox:Locator
    readonly linkWebTable:Locator
    readonly linkButtons:Locator
    readonly linkLinks:Locator
    readonly linkUplaoddownload:Locator
    readonly linkForm:Locator
    readonly linkPractiseForm:Locator
    readonly linkAlertFrameWindow:Locator
    readonly linkBrowserwindow:Locator
    readonly linkalert:Locator
    readonly linkFrames:Locator
    readonly linkNestedFrames:Locator
    readonly linkModelDialog:Locator
    readonly linkWidget:Locator
    readonly linkAutoComplete:Locator
    readonly linkDatePicker:Locator
    readonly linkSlider:Locator
    readonly linkProgressBar:Locator
    readonly linkTabs:Locator
    readonly linkToolTips:Locator
    readonly linkMenu:Locator
    readonly linkSelectMenu:Locator
    readonly linkInteraction:Locator
    readonly linkSortable:Locator
    readonly linkzselectable:Locator
    readonly linkResizable:Locator
    readonly linkDroppable:Locator
    readonly linkDragable:Locator

    constructor(page:Page){
        this.page=page
        this.elementbtn=page.getByText("Elements")
        this.textboxbutton=page.getByRole("link",{name:"Text Box"})
        this.linkCheckbox = page.getByRole("link",{name:"Check Box"})
        this.linkWebTable=page.getByRole("link",{name:"Web Tables"})
        this.linkButtons=page.getByRole("link",{name:"Buttons"})
        this.linkLinks=page.getByRole("link",{name:"Links",exact:true})
        this.linkUplaoddownload=page.getByRole("link",{name:"Upload and Download"})
        this.linkForm=page.getByRole("link",{name:"Forms"})
        this.linkPractiseForm=page.getByRole("link",{name:"Practice Form"})
        this.linkAlertFrameWindow=page.getByText("Alerts, Frame & Windows")
        this.linkBrowserwindow=page.getByRole("link",{name:"Browser Windows"})
        this.linkalert=page.getByRole("link",{name:"Alerts",exact:true})
        this.linkFrames=page.getByRole("link",{name:"Frames",exact:true})
        this.linkNestedFrames=page.getByRole("link",{name:"Nested Frames",exact:true})
        this.linkModelDialog=page.getByRole("link",{name:"Modal Dialogs",exact:true})
        this.linkWidget=page.getByText("Widgets")
        this.linkAutoComplete=page.getByText("Auto Complete")
        this.linkDatePicker=page.getByText("Date Picker")
        this.linkSlider=page.getByText("Slider")
        this.linkProgressBar=page.getByText("Progress Bar")
        this.linkTabs=page.getByText("Tabs")
        this.linkToolTips=page.getByText("Tool Tips")
        this.linkMenu=page.getByText("Menu",{exact:true})
        this.linkSelectMenu=page.getByText("Select Menu")
        this.linkInteraction=page.getByText("Interactions")
        this.linkSortable=page.getByRole("link",{name:"Sortable"})
        this.linkzselectable=page.getByRole("link",{name:"Selectable"})
        this.linkResizable=page.getByRole("link",{name:"Resizable"})
        this.linkDroppable=page.getByRole("link",{name:"Droppable"})
        this.linkDragable=page.getByRole("link",{name:"Dragabble"})

    }

    async openTextBoxpage(){
        await this.elementbtn.click()
        await this.textboxbutton.click()
    }

    async openCheckBoxPage(){
        await this.elementbtn.click()
        await this.linkCheckbox.click()
    }

    async openWebTables(){
        await this.elementbtn.click()
        await this.linkWebTable.click()
    }

    async openButtonsPage(){
        await this.elementbtn.click()
        await this.linkButtons.click()
    }
    
    async openLinks(){
        await this.elementbtn.click()
        await this.linkLinks.click()
    }

    async openUploaddownlaodpage(){
        await this.elementbtn.click()
        await this.linkUplaoddownload.click()
    }

    async openPractiseFormPage(){
        await this.linkForm.click()
        await this.linkPractiseForm.click()
    }

    async openWindowPage(){
        await this.linkAlertFrameWindow.click()
        await this.linkNestedFrames.click()
    }

    async openAlertPage(){
        await this.linkAlertFrameWindow.click()
        await this.linkalert.click()
    }

    async pageFrames(){
        await this.linkAlertFrameWindow.click()
        await this.linkFrames.click()
    }

    async pageNestedFrames(){
        //await this.linkAlertFrameWindow.click()
        await this.linkNestedFrames.click()
    }

    async pageModelDialog(){
        await this.linkAlertFrameWindow.click()
        await this.linkModelDialog.click()
    }

    async openAutoCompletePage(){
       await this.linkWidget.click()
       await this.linkAutoComplete.click()
    }
    async openDatePickerPage(){
       await this.linkWidget.click()
       await this.linkDatePicker.click()
    }
    async openSliderPage(){
       await this.linkWidget.click()
       await this.linkSlider.click()
    }
    async openProgressBarPage(){
       await this.linkWidget.click()
       await this.linkProgressBar.click()
    }
    async openTabsPage(){
       await this.linkWidget.click()
       await this.linkTabs.click()
    }
    async openToolTipsPage(){
       await this.linkWidget.click()
       await this.linkToolTips.click()
    }
    async openMenuPage(){
       await this.linkWidget.click()
       await this.linkMenu.click()
    }
    async openSelectMenuPage(){
       await this.linkWidget.click()
       await this.linkSelectMenu.click()
    }

    async openSortable(){
        await this.linkInteraction.click()
        await this.linkSortable.click()
    }
     async openSelectable(){
        await this.linkInteraction.click()
        await this.linkSelectMenu.click()
    }
     async openResizable(){
        await this.linkInteraction.click()
        await this.linkResizable.click()
    }
     async openDroppable(){
        await this.linkInteraction.click()
        await this.linkDroppable.click()
    }
     async openDragabble(){
        await this.linkInteraction.click()
        await this.linkDragable.click()
    }
}