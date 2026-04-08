import { createContainer, createButton, createList, getProjectName, findProject, createButtonField } from "./helpers";
import { format } from "date-fns";
import { createChecklistForm, clearCheckListInput } from "./checklist-form";

export function createTaskPage(task, project) {
    const taskData = createTaskData(task, project);

    return taskData;
}

function createTaskData(task, project) {
    const container = createContainer("task-page");
    const taskHeader = createTaskProjectHeader(project, "project-name-header");
    const taskDetails = createContainer("task-details");
    const taskTitle = createTaskTitle(task);
    const taskDueDate = createTaskDueDate(task);
    const taskDescription = createTaskDescription(task);
    const taskNotes = createTaskNotes(task);
    const checkListForm = createChecklistForm(task);
    const checkList = createList("checklist", "checklist-item", task.checklist.values, appendToList);
    addStatusToContainer(taskDetails, task.completed);

    taskDetails.append(
        taskTitle,
        taskDueDate,
        taskDescription,
        taskNotes,
        checkListForm,
        checkList
    )

    container.append(
        taskHeader,
        taskDetails
    )

    return container;
}

function addStatusToContainer(container, completed) {
    if (completed) {
        container.classList.add("complete");
    }
}

function createTaskStatusButton(task) {
    const button = createButtonField("status-toggle", task.completed ? "Complete" : "Incomplete");

    return button;
}

function createTaskProjectHeader(project, headerClass) {
    const container = createContainer("task-project-name");
    const header = document.createElement("h2");
    header.textContent = "Project: ";
    header.classList.add(headerClass);
    const projectButton = createButton("project-link", project.name);
    projectButton.dataset.name = project.name;

    container.append(header);
    header.append(projectButton);

    return container;
}

function createTaskTitle(task) {
    const container = createContainer("task-title");
    const header = document.createElement("h3");
    header.textContent = task.title.value;
    const taskStatusButton = createTaskStatusButton(task);
    const taskPriorityButton = createButtonField("priority-toggle", task.getPriority());
    const editButton = createButton("edit-task", "Edit");
    addPriorityToButtonClass(taskPriorityButton.querySelector("button"), task.getPriority());

    container.append(header, taskStatusButton, taskPriorityButton, editButton);

    return container;
}

function addPriorityToButtonClass(button, priority) {
    button.classList.add(priority);
}

function createTaskDueDate(task) {
    const container = createContainer("task-due-date");
    const formattedDate = format(task.dueDate.value, "MMMM d, y")
    container.textContent = `Due Date: ${formattedDate}`;

    return container;
}

function createTaskDescription(task) {
    const container = createContainer("task-description");
    const p = document.createElement("p");
    p.textContent = task.description.value;

    container.append(p);

    return container;
}

function createTaskNotes(task) {
    const container = createContainer("task-notes");
    const noteHeader = document.createElement("h4");
    const p = document.createElement("p");

    noteHeader.textContent = "Notes";
    p.textContent = task.notes.value;

    container.append(noteHeader, p);

    return container;
}

function appendToList(ul, item, containerName) {
    const itemDiv = createCheckListItem(item, containerName);
    ul.append(itemDiv);
}

export function addCheckListItemToPage(checkListItem) {
    const contentDiv = document.querySelector(".content");

    if ( contentDiv.dataset.pageId == "task-page") {
        const ul = document.querySelector(".checklist ul");
        appendToList(ul, checkListItem, "checklist-item");
    }
}

function createCheckListItem(item, containerName) {
    const li = document.createElement("li");
    const itemContainer = createContainer(containerName);
    itemContainer.dataset.id = item.id;

    insertItemAndStatus(item, itemContainer);

    li.append(itemContainer);

    return li;
}

function insertItemAndStatus(item, itemContainer) {
    const checkbox = document.createElement("input");
    checkbox.setAttribute("type", "checkbox");
    const button = createButton("delete-checklist-item", "delete");

    if ( item.completed ) {
        checkbox.setAttribute("checked", "");
        const del = document.createElement("del");

        del.textContent = item.value
        del.prepend(checkbox)
        
        itemContainer.append(del);
        itemContainer.append(button);
    } else {
        itemContainer.textContent = item.value;
        itemContainer.prepend(checkbox);
        itemContainer.append(button);
    }
}

export function addCheckListItem(form, projectList) {
    const value = getValueFromForm(form);
    const taskName = getTaskName();
    const project = findProject(projectList, getProjectName());
    const task = project.getToDoFromName(taskName);

    task.checklist.add(value);
    clearCheckListInput();
}

function getValueFromForm(form) {
    const formData = new FormData(form);
    const item = Object.fromEntries(formData.entries());

    return item.value
}

export function getTaskName() {
    const taskHeader = document.querySelector(".task-title h3");
    
    return taskHeader.textContent;
}

export function updateList(target, projectList) {
    const task = getTask(projectList);
    const id = getIdFromContainer(target.parentElement);

    const item = task.checklist.findItemFromID(id);
    item.toggle();
    toggleDelWrap(target);
}

function getTask(projectList) {
    const project = findProject(projectList, getProjectName());
    const taskName = getTaskName();
    const task = project.getToDoFromName(taskName);

    return task;
}

function getIdFromContainer(container) {
    if (container.nodeName == "DEL") {
        container = container.parentElement;
    }

    return container.dataset.id;
}

function toggleDelWrap(target) {
    if ( target.parentElement.nodeName == "DEL" ) {
        removeDelWrap(target);
    } else {
        addDelWrap(target);
    }
}

function removeDelWrap(target) {
    const container = target.parentElement.parentElement;
    const del = target.parentElement;
    const text = getTextExceptButton(container);
    const button = container.querySelector("button");

    container.textContent = text;
    container.prepend(target);
    container.append(button);
    del.remove();
}

function addDelWrap(target) {
    const container = target.parentElement;
    const text = getTextExceptButton(container);
    const button = container.querySelector("button");
    const delWrapper = document.createElement("del");

    delWrapper.textContent = text;
    delWrapper.prepend(target);
    container.replaceChildren(delWrapper);
    container.append(button);
}

export function deleteChecklistItem(target, projectList) {
    const divContainer = target.closest("div.checklist-item");

    deleteListItemFromTask(divContainer, projectList);
    deleteListItemFromPage(divContainer);
}

function deleteListItemFromPage(divContainer) {
    const li = divContainer.closest("li");
    li.remove();
}

function deleteListItemFromTask(container, projectList) {
    const task = getTask(projectList);
    const id = getIdFromContainer(container);
    const item = task.checklist.findItemFromID(id);

    task.checklist.remove(item);
}

function getTextExceptButton(container) {
    const clone = container.cloneNode(true);
    const cloneButton = clone.querySelector("button");
    cloneButton.remove();

    return clone.textContent;
}