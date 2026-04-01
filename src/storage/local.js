import createToDoItem from "../modules/todo";
import { createProject } from "../modules/project";
import { format } from "date-fns";

export function saveToLocal(projectList) {
    localStorage.setItem("projectList", JSON.stringify(projectList));
}

export function loadProjectsFromLocal() {
    if ( localStorage.getItem("projectList") ) {
        const projectsFromLocal = JSON.parse(localStorage.getItem("projectList"));
        const projectList = [];

        for ( const project of projectsFromLocal ) {
            projectList.push(buildProjectObject(project));
        }
    }
}

function buildProjectObject(project) {
    const projectObject = createProject(project.name);

    for ( const task of project.list ) {
        projectObject.addItem(buildTaskObject(task));
    }

    return projectObject;
}

function buildTaskObject(task) {
    const toDoItem = createToDoItem(task.title.value, task.description.value, format(task.dueDate.value, "y-M-d"), task.notes.value);
    updateCompletedAndPriority(task, toDoItem);
    buildChecklistItems(task, toDoItem);

    return toDoItem;
}

function buildChecklistItems(taskDeSerialized, toDoItem) {
    for ( const checkListItem of taskDeSerialized.checklist.values) {
        toDoItem.checklist.add(checkListItem.value);
        toggleIfChecklistItemCompleted(checkListItem, toDoItem)
    }
}

function toggleIfChecklistItemCompleted(checkListItem, toDoItem) {
    if ( checkListItem.completed ) {
        toDoItem.checklist.values.at(-1).toggle()
    }
}

function updateCompletedAndPriority(taskDeSerialized, toDoItem) {
    if ( taskDeSerialized.completed ) {
        toDoItem.toggle();
    }

    switch (taskDeSerialized.priority) {
        case "medium":
            togglePriorityNTimes(toDoItem, 1);
            break;
        case "high":
            togglePriorityNTimes(toDoItem, 2);
            break;
    }
}

function togglePriorityNTimes(toDoItem, nTimes) {
    for ( let i = 0; i < nTimes; ++i) {
        toDoItem.togglePriority();
    }
}

