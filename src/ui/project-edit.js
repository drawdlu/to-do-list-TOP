import { createProjectForm } from "./project-form";
import { getProjectName } from "./helpers";

export function loadProjectEditForm(projectList) {
    const projectContainer = document.querySelector("div.project-container");
    const projectName = getProjectName();
    removeHeading();

    const formContainer = createProjectForm();
    editForm(formContainer, projectName);
    projectContainer.prepend(formContainer);

}

function removeHeading() {
    const headingContainer = document.querySelector("div.project-name");
    headingContainer.remove();
}

function editForm(formContainer, projectName) {
    const button = formContainer.querySelector("button");
    changeButton(button);

    const input = formContainer.querySelector("input");
    changeInput(input, projectName);

    const form = formContainer.querySelector("form");
    form.dataset.projectName = projectName;
}

function changeInput(input, projectName) {
    input.value = projectName;
}

function changeButton(button) {
    button.textContent = "Save Edit";
    button.dataset.action = "save-project-edit";
}
