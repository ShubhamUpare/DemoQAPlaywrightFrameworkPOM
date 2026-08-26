import { Locator,Page } from "playwright";

export class Intercation{

    readonly page:Page
    readonly listOne:Locator
    readonly listTwo:Locator
    readonly gridOne:Locator
    readonly gridTwo:Locator
    readonly linkGrid:Locator
    readonly resizeBoxhandler:Locator
    readonly resizeContainer:Locator
    readonly dragBoxSimple:Locator
    readonly textDroppedSimple:Locator

    constructor(page:Page){
        this.page=page
        this.listOne=page.locator(".list-group div",{hasText:"One"})
        this.listTwo=page.locator(".list-group div",{hasText:"Two"})
        this.gridOne=page.locator(".create-grid div",{hasText:"One"})
        this.gridTwo=page.locator(".create-grid div",{hasText:"Two"})
        this.linkGrid=page.getByText("Grid")
        this.resizeBoxhandler=page.locator(".react-resizable-handle").first()
        this.resizeContainer=page.locator(".constraint-area")
        this.dragBoxSimple=page.locator("#simpleDropContainer #draggable")
        this.textDroppedSimple=page.locator("#simpleDropContainer #droppable")
    }

    async sortListItem(){
       // await this.listOne.dragTo(this.listTwo)
       await this.listOne.scrollIntoViewIfNeeded()
        const bbSource= await this.listOne.boundingBox()
        const bbTarget=await this.listTwo.boundingBox()
        if(!bbSource || !bbTarget) {
            throw Error ("error")
        }
        await this.page.mouse.move(bbSource?.x+bbSource.width/2,bbSource?.y+bbSource.height/2)
        await this.page.mouse.down()
        await this.page.mouse.move(bbTarget.x+bbTarget.width/2,bbTarget.y+bbTarget.height/1.5,{steps:20})
        await this.page.mouse.up()
    }

    async sortGridItem(){
        await this.linkGrid.click()
        await this.gridOne.scrollIntoViewIfNeeded()
        const bbSource= await this.gridOne.boundingBox()
        const bbTarget= await this.gridTwo.boundingBox()
        if(!bbSource || !bbTarget){
            throw Error ("error ")
        }
        await this.page.mouse.move(bbSource?.x+bbSource.width/2,bbSource?.y+bbSource.height/2)
        await this.page.mouse.down()
        await this.page.mouse.move(bbTarget.x+bbTarget.width/2,bbTarget.y+bbTarget.height/1.5,{steps:20})
        await this.page.mouse.up()
    }

    async resizable(){
        await this.resizeBoxhandler.scrollIntoViewIfNeeded()
        const bbSource= await this.resizeBoxhandler.boundingBox()
        const bbTarget= await this.resizeContainer.boundingBox()
        if(!bbSource || !bbTarget){
            throw Error ("error ")
        }
        await this.page.mouse.move(bbSource?.x+bbSource.width/2,bbSource?.y+bbSource.height/2)
        await this.page.mouse.down()
        await this.page.mouse.move(bbTarget.x+bbTarget.width,bbTarget.y+bbTarget.height,{steps:20})
        await this.page.mouse.up()

    }

    async simpledragAndDrop(){
        await this.dragBoxSimple.scrollIntoViewIfNeeded()
        const bbSource= await this.dragBoxSimple.boundingBox()
        const bbTarget= await this.textDroppedSimple.boundingBox()
        if(!bbSource || !bbTarget){
            throw Error ("error ")
        }
        await this.page.mouse.move(bbSource.x+bbSource.width/2,bbSource.y+bbSource.height/2)
        await this.page.mouse.down()
        await this.page.mouse.move(bbTarget.x+bbTarget.width/2,bbTarget.y+bbTarget.height/2,{steps:20})
        await this.page.mouse.up()
    }

}