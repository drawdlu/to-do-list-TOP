import { getProjectFromPage, getTaskNameFromProjectPage } from "./helpers";
import { getTaskName } from "./to-do-page";

export function toggleStatus(target, projectList) {
    const contentDiv = document.querySelector(".content");
    const dataPageId = contentDiv.dataset.pageId;

    if ( dataPageId == "project-page" ) {
        toggleStatusOnProjectPage(target, projectList);
    } else if ( dataPageId == "task-page" ) {
        toggleStatusOnTaskPage(target, projectList);
    }
}

export function priorityToggle(target, projectList) {
    const contentDiv = document.querySelector(".content");
    const dataPageId = contentDiv.dataset.pageId;

    if ( dataPageId == "project-page" ) {
        togglePriorityOnProjectPage(target, projectList);
    } else if ( dataPageId == "task-page" ) {
        togglePriorityOnTaskPage(target, projectList);
    }
}

function togglePriorityOnTaskPage(target, projectList) {
    const task = getTaskFromTaskPage(projectList);
    task.togglePriority();
    
    updatePriorityButton(target, task.getPriority());
}

function togglePriorityOnProjectPage(target, projectList) {
    const task = getTaskFromProjectPage(target, projectList);
    task.togglePriority();

    updatePriorityButton(target, task.getPriority());
}

function updatePriorityButton(button, value) {
    button.textContent = value;
    button.className = value;
}

function toggleStatusOnProjectPage(target, projectList) {
    const task = getTaskFromProjectPage(target, projectList);

    if ( allChecklistItemsFinished(task) || task.completed ) {
        task.toggle();
        updateStatusButton(target, task.completed);
        updateContainerStatus(target.closest("div.todo-item"));
    } else {
        alertPendingChecklistItems();
    }
}

function toggleStatusOnTaskPage(target, projectList) {
    const task = getTaskFromTaskPage(projectList);

    if ( allChecklistItemsFinished(task) || task.completed ) {
        task.toggle();
        updateStatusButton(target, task.completed);
        updateContainerStatus(target.closest("div.task-details"));
    } else {
        alertPendingChecklistItems();
    }
}

function alertPendingChecklistItems() {
    alert("You still have pending checklist items on this task.")
}

function allChecklistItemsFinished(task) {
    const checklistItems = task.checklist.values;
    const finished = checklistItems.every( item => item.completed );

    return finished
}


function getTaskFromTaskPage(projectList) { 
    const taskName = getTaskName();
    const project = getProjectFromPage(projectList);

    return project.getToDoFromName(taskName);
}

function getTaskFromProjectPage(target, projectList) {
    const taskName = getTaskNameFromProjectPage(target);
    const project = getProjectFromPage(projectList);

    return project.getToDoFromName(taskName);
}

function updateStatusButton(button, completed) {
    if ( completed ) {
        button.textContent = "Complete"
    } else {
        button.textContent = "Incomplete"
    }
}

function updateContainerStatus(container) {
    if (container) {
        container.classList.toggle("complete");
    }
}