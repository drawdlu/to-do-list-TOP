import { createProjectsOverview } from "./projects-overview";
import { createProjectPage, createProjectHeading } from "./project-page";
import { createProjectForm } from "./project-form";
import { findProject, getProjectName } from "./helpers";
import { createTaskPage } from "./to-do-page";
import { updateNavigationProjectName } from "./navigation";
import { updateFormProjectName } from "./todo-form";

const pages = {
    "projects": createProjectsOverview,
    "create-project": createProjectForm
}

export function findAndLoadPage(projectList, button) {
    if (button.dataset.action === "project-link" ) {
        const project = findProject(projectList, button.dataset.name);
        loadProjectPage(project);
    } else {
        loadNavPage(projectList, button);
    }
}

function loadNavPage(projectList, button) {
    const pageId = button.dataset.action;
    const contentDiv = getContentDiv();
    const page = pages[pageId](projectList);

    clearDiv(contentDiv);
    contentDiv.append(page);
}

export function loadProjectPage(project) {
    const contentDiv = getContentDiv();
    const projectPage = createProjectPage(project);
    changeDataPageID("project-page");

    clearDiv(contentDiv);
    contentDiv.append(projectPage);
}

function changeDataPageID(name) {
    const contentDiv = document.querySelector(".content");
    contentDiv.dataset.pageId = name;
}

function getContentDiv() {
    return document.querySelector("div.content");
}

function clearDiv(div) {
    div.textContent = "";
}

export function loadProjectListPage(projectList) {
    const contentDiv = getContentDiv();
    const projectListPage = createProjectsOverview(projectList);

    clearDiv(contentDiv);
    contentDiv.append(projectListPage);
}

export function loadTaskPage(button, projectList) {
    const taskPage = getTaskPage(button, projectList);
    const content = document.querySelector("main .content");
    changeDataPageID("task-page");

    clearDiv(content);
    content.append(taskPage);
}

function getTaskPage(button, projectList) {
    const project = getProject(projectList);
    const toDo = getToDO(button, project);

    return createTaskPage(toDo, project);
}

function getProject(projectList) {
    const projectName = getProjectName();
    
    return findProject(projectList, projectName);
}

function getToDO(button, project) {
    const toDoName = button.dataset.name;

    return project.getToDoFromName(toDoName);
}

export function loadTaskFromEdit(data) {
    const button = document.querySelector("form button");
    button.dataset.name = data.taskTitle;

    loadTaskPage(button, data.projectList);
}

export function updateProjectNames(names) {
    removeProjectEditForm();
    addProjectHeading(names.newName);
    updateNavigationProjectName(names);
    updateFormProjectName(names.newName);
}

function addProjectHeading(projectName) {
    const projectContainer = document.querySelector("div.project-container");
    const projectHeader = createProjectHeading(projectName);

    projectContainer.prepend(projectHeader);
}

function removeProjectEditForm() {
    const formContainer = document.querySelector("div.project-form");

    formContainer.remove();
}