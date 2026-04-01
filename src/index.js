import "./styles.css";
import { format } from "date-fns";

import { createProject, removeTask } from "./modules/project";
import createToDoItem from "./modules/todo";
import { deleteProject } from "./ui/projects-overview";
import { createProjectFromForm, saveProjectEdit } from "./ui/project-form";
import { createToDoFromForm, clearForm, saveEdit } from "./ui/todo-form";
import { addItemToPage, deleteTask } from "./ui/project-page";
import { findAndLoadPage, loadProjectListPage, loadProjectPage, loadTaskPage, loadTaskFromEdit, updateProjectNames } from "./ui/page-load";
import { events } from "./modules/pubsub";
import { addProject, removeProjectFromNav } from "./ui/navigation";
import { loadTaskEditForm } from "./ui/to-do-edit";
import { loadProjectEditForm } from "./ui/project-edit";
import { addCheckListItemToPage, addCheckListItem, updateList, deleteChecklistItem } from "./ui/to-do-page";
import { toggleStatus, priorityToggle } from "./ui/task-toggle";
import { saveToLocal, loadProjectsFromLocal } from "./storage/local";

events.on("createNewProject", addProject);
events.on("createNewProject", addToList);
events.on("createNewProject", loadProjectPage);
events.on("createToDo", clearForm);
events.on("createToDo", addItemToPage);
events.on("projectDeletion", removeProjectFromNav);
events.on("deleteTask", removeTask);
events.on("editTask", loadTaskFromEdit);
events.on("editProject", updateProjectNames);
events.on("createCheckListItem", addCheckListItemToPage);
events.on("projectCRUD", saveProjectList);

const projectList = [];

loadProjectsFromLocal();

createDefaultIfProjectListEmtpy();
// localStorage.setItem("projectList", []);

function createDefaultIfProjectListEmtpy() {
    if ( projectList.length == 0 ) {
        createDefaultProject();
    }
}

function saveProjectList() {
    saveToLocal(projectList);
}

function addToList(project) {
    projectList.push(project);
}

function createDefaultProject() {
    const defaultProject = createProject("Default");
    const currentDate = format(new Date(), "y-M-d");
    const defatultToDo = createToDoItem("Default Task", "This is a sample description", currentDate, "This is a sample note");
    defaultProject.addItem(defatultToDo);
    events.emit("projectCRUD");
}

loadProjectListPage(projectList);

const nav = document.querySelector("nav");

nav.addEventListener("click", e => {
    const navTarget = e.target;

    if (navTarget.nodeName === "BUTTON") {
        findAndLoadPage(projectList, navTarget);
    }
});

const main = document.querySelector("main");

main.addEventListener("submit", e => {
    e.preventDefault()

    const form = document.querySelector("form");
    const targetDataAction = e.submitter.dataset.action;

    switch (targetDataAction) {
        case "create-to-do":
            createToDoFromForm(form, projectList);
            break;
        case "create-project":
            createProjectFromForm(form, projectList);
            break;
        case "save-task-edit":
            saveEdit(form, projectList);
            break;
        case "save-project-edit":
            saveProjectEdit(form, projectList);
            break;
        case "add-checklist-item": 
            addCheckListItem(form, projectList);
            break;
    }
    events.emit("projectCRUD");
})

main.addEventListener("click", e => {
    const target = e.target;

    if ( target.nodeName === "BUTTON" ) {
        const targetDataAction = target.dataset.action;

        switch (targetDataAction) {
            case "delete-project":
                deleteProject(target, projectList);
                events.emit("projectCRUD");
                break;
            case "delete-task":
                deleteTask(target, projectList);
                events.emit("projectCRUD");
                break;
            case "project-link":
                findAndLoadPage(projectList, target);
                break;
            case "to-do-link":
                loadTaskPage(target, projectList);
                break;
            case "edit-task":
                loadTaskEditForm(projectList);
                break;
            case "edit-project-name":
                loadProjectEditForm(projectList);
                break;
            case "delete-checklist-item":
                deleteChecklistItem(target, projectList);
                events.emit("projectCRUD");
                break;
            case "status-toggle": 
                toggleStatus(target, projectList);
                events.emit("projectCRUD");
                break;
            case "priority-toggle": 
                priorityToggle(target, projectList);
                events.emit("projectCRUD");
                break;
        }
    }
})

main.addEventListener("change", e => {
    const target = e.target;

    if ( target.nodeName === "INPUT" && target.type === "checkbox") {
        updateList(target, projectList);
        events.emit("projectCRUD");
    }
})