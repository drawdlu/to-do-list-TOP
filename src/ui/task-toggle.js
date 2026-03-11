import { getProjectFromPage, getTaskNameFromProjectPage } from "./helpers";
import { updateStatusButton } from "./project-page";

export function toggleStatus(target, projectList) {
    const contentDiv = document.querySelector(".content");
    const dataPageId = contentDiv.dataset.pageId;

    if ( dataPageId == "project-page" ) {
        toggleStatusOnProjectPage(target, projectList);
    } else if ( dataPageId == "task-page" ) {
        console.log("task page");
    }
}

function toggleStatusOnProjectPage(target, projectList) {
    const task = getTaskFromProjectPage(target, projectList);
    task.toggle();

    updateStatusButton(target, task.completed);
}

function getTaskFromProjectPage(target, projectList) {
    const taskName = getTaskNameFromProjectPage(target);
    const project = getProjectFromPage(projectList);

    return project.getToDoFromName(taskName);
}