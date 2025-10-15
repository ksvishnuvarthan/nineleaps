import { Page } from "@playwright/test";

export const urls = {
    'kanbanPage': 'https://kanban-566d8.firebaseapp.com/'
}

export default class NavigationUtils{

    async navigateToKanbanPage(page: Page){
        await page.goto(urls.kanbanPage);
    }
}
