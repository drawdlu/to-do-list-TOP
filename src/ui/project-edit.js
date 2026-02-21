import { createProjectForm } from "./project-form";
import { getProjectName } from "./helpers";

export function loadProjectEditForm(projectList) {
    const projectContainer = document.querySelector("div.project-container");
    const projectName = getProjectName();
    removeHeading();

    const form = createProjectForm();
    editForm(form, projectName);
    projectContainer.prepend(form);

}

function removeHeading() {
    const headingContainer = document.querySelector("div.project-name");
    headingContainer.remove();
}

function editForm(form, projectName) {
    const button = form.querySelector("button");
    changeButton(button);

    const input = form.querySelector("input");
    changeInput(input, projectName);
}

function changeInput(input, projectName) {
    input.value = projectName;
}

function changeButton(button) {
    button.textContent = "Edit Name";
    button.dataset.action = "save-project-edit";
}
