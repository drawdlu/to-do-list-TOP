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
    console.log(task);
    const toDoItem = createToDoItem(task.title.value, task.description.value, format(task.dueDate.value, "y-M-d"), task.notes.value);
    updateCompletedAndPriority(task, toDoItem);
    return toDoItem;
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

