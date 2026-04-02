import { format } from "date-fns";
import createForm from "./todo-form";
import { getProjectName, findProject } from "./helpers";

export function loadTaskEditForm(projectList) {
    const container = getContainer();
    const form = createToDoForm(projectList);
    removeDetails();
    container.append(form);
}

function removeDetails() {
    const detailsDiv = document.querySelector(".task-details");

    detailsDiv.remove();
}

function getContainer() {
    const container = document.querySelector(".task-page");

    return container;
}

function createToDoForm(projectList) {
    const container = createForm();
    const form = container.querySelector("form");
    const task = getTask(projectList);
    populateForm(form, task);

    return container;
}

function getTask(projectList) {
    const project = findProject(projectList, getProjectName());
    const taskName = getTaskName();
    
    return project.getToDoFromName(taskName);
}

function getTaskName() {
    const taskTitleHeader = document.querySelector(".task-title h3");

    return taskTitleHeader.textContent
}

function populateForm(form, task) {
    const title = form.querySelector("#title");
    const description = form.querySelector("#description");
    const date = form.querySelector("#date");
    const notes = form.querySelector("#notes");
    const button = form.querySelector(".buttons button");
    const projectName = getProjectName();

    title.value = task.title.value;
    description.value = task.description.value;
    date.value = format(task.dueDate.value, "yyyy-MM-dd");
    notes.value = task.notes.value;

    changeToEditButton(button);
    
    form.dataset.taskTitle = task.title.value;
    form.dataset.projectName = projectName;

    return form;
}

function changeToEditButton(button) {
    button.dataset.action = "save-task-edit";
    button.textContent = "Save Edit";
}