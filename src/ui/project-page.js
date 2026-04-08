import { format } from "date-fns";
import createForm from "./todo-form";
import { createContainer, createButtonField, createList, createItemName, findProject, getProjectName, createButton } from "./helpers";
import { events } from "../modules/pubsub";

export function createProjectPage(project) {
    const projectContainer = createContainer("project-container");
    const titleHeading = createProjectHeading(project.name);
    const formDiv = createForm();
    const list = createList("task-list", "todo-item", project.list, appendToList);

    addNameToForm(formDiv, project.name);

    projectContainer.append(
        titleHeading,
        formDiv,
        list
    );

    return projectContainer;
}

function addNameToForm(formDiv, projectName) {
    const form = formDiv.querySelector("form");
    form.dataset.projectName = projectName;
}

export function createProjectHeading(name) {
    const container = createContainer("project-name");
    const h2 = document.createElement("h2");
    const button = createButton("edit-project-name", "Edit Name");
    h2.textContent = name;
    h2.classList.add("project-name-header");

    container.append(h2, button);

    return container;
}

function appendToList(ul, item, containerName) {
    const itemDiv = createListItem(item.title.value, item.dueDate.value, item.completed, item.getPriority(), containerName);
    ul.append(itemDiv);
}

function createListItem(title, date, status, priority, containerName) {
    const li = document.createElement("li");
    const itemContainer = createContainer(containerName);
    const itemName = createItemName("to-do-link", title);
    const itemDate = createItemDate(date);
    const buttons = createButtonField("delete-task", "Delete");
    const statusButton = createStatusButton(status);
    const priorityButton = createPriorityButton(priority);
    addStatusToContainer(itemContainer, status);

    itemContainer.append(
        itemName,
        statusButton,
        priorityButton,
        itemDate,
        buttons
    )

    li.append(itemContainer)

    return li;
}

function addStatusToContainer(container, status) {
    if (status) {
        container.classList.add("complete");
    }
}

function createPriorityButton(value) {
    const priorityButton = createButtonField("priority-toggle", value);
    const button = priorityButton.querySelector("button");
    button.className = value;

    return priorityButton;
}

function createStatusButton(completed) {
    if ( completed ) {
        return createButtonField("status-toggle", "Complete");
    } else {
        return createButtonField("status-toggle", "Incomplete");
    }
}

function createItemDate(date) {
    const dateContainer = createContainer("date");
    dateContainer.append(createDueDateSpan(), formatDate(date))

    return dateContainer;
}

function formatDate(date) {
    return format(date, "eee LLLL d y")
}

function createDueDateSpan() {
    const span = document.createElement("span");
    span.textContent = "Due Date: ";

    return span;
}

export function addItemToPage(todo) {
    const ul = document.querySelector(".task-list ul");
    appendToList(ul, todo, "todo-item")
}

export function deleteTask(target, projectList) {
    if ( !confirm("Are you sure you want to delete this task?") ) return;
    
    const container = getContainer(target);
    const projectName = getProjectName();
    const taskTitle = getTaskNameFromContainer(container);
    const project = findProject(projectList, projectName);

    container.remove();
    events.emit("deleteTask", {project, taskTitle});
}

function getTaskNameFromContainer(container) {
    const titleButton = container.querySelector(".todo-item .name button");
    
    return titleButton.textContent;
}

function getContainer(targetButton) {
    return targetButton.parentElement.parentElement.parentElement;
}