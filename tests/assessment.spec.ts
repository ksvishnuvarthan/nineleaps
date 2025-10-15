import test from "@playwright/test";
import NavigationUtils from "../utils/navigationUtils";
import KanbanPage from "../pages/kanbanPage";


test('first test', async ({page}) => {
    
    const navigationUtils = new NavigationUtils();
    await navigationUtils.navigateToKanbanPage(page);

    const kanbanPage = new KanbanPage(page)
    const columnNames: string[] = await kanbanPage.getColumnNames();
    console.log(columnNames[1]);
    // const card = await kanbanPage.getCardWithUnfinishedSubtask(columnNames[1]);
    // const completedSubTask = await kanbanPage.clickCard(card);



})