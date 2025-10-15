import { Page } from "@playwright/test";


export default class KanbanPage{

    page: Page;

    constructor(page: Page){
        this.page = page;
    }

    async getColumnNames(){
        const sectionLocators = await this.page.locator('//section').all();
        let sectionHeaders: string[] = [];
        for(let locator of sectionLocators){
            const title = await locator.locator('//h2').textContent() || '';
            console.log(title);
            sectionHeaders.push(title);
        }
        return sectionHeaders;
    }

    async getCardWithUnfinishedSubtask(sectionName: string){
        const articles = await this.page.locator(`//section[descendant::text()='${sectionName}']//article`).all();
        for(let locator of articles){
            let articleHeader = await locator.locator('//h3').textContent() || '';
            let subtasksCount = await locator.locator('//p').textContent() || ''; //[4,of,4,substasks]
            let contents = subtasksCount.split(' ');
            if(contents[0] != contents[2]){
                return articleHeader            //Neural port quantifying
            }
        }
        return '';
    }

    async clickCard(cardName: string){
        await this.page.getByText(cardName).click();
        //input[@class="cursor-pointer"]

    }

    async moveCardToFirstColumn(){
        const locator = this.page.locator(`//p[text()=' Current Status ']//following-sibling::div[@value="Periodic"]`);
        await locator.click();
        await locator.locator('//div[1]')

    }
}