import { createButton } from "./helpers";

export function addProject(project) {
    const ulContainer = document.querySelector("nav ul.projects");
    const li = document.createElement("li");
    const link = createButton("project-link", project.name);

    link.dataset.name = project.name;

    li.append(link);
    ulContainer.append(li);
}

export function removeProjectFromNav(projectName) {
    const button = document.querySelector(`button[data-name="${projectName}"]`)
    const liContainer = button.parentElement;
    liContainer.remove();
}

export function updateNavigationProjectName(names) {
    const button = document.querySelector(`button[data-name="${names.oldName}"]`)
    const newName = names.newName

    button.textContent = newName;
    button.dataset.name = newName;
}