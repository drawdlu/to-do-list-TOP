import { createContainer, createInputFormField, createButtonField, addRequired, findProject } from "./helpers";
import { createProject } from "../modules/project";
import { events } from "../modules/pubsub";

export function createProjectForm() {
    const container = createContainer("project-form");
    const form = document.createElement("form");
    const nameField = createInputFormField("name", "text", "Project Name: ");
    const buttonField = createButtonField("create-project", "Create");
    
    addRequired(nameField);
    container.append(form);
    form.append(nameField, buttonField);

    return container;
}

export function createProjectFromForm(form, projectList) {
    const newProjectName = getProjectNameFromForm(form);

    if (projectExists(newProjectName, projectList)) {
        alert("This project already exists");
    } else if ( newProjectName.trimStart() === "" ) {
        alert("Name Required");
    } else {
        createProject(newProjectName);
    }   

}

function projectExists(name, projectList) {
    const projectNames = projectList.map( (project) => project.name.toLowerCase() );
    
    if (projectNames.includes(name.toLowerCase())) {
        return true;
    } else {
        return false;
    }
}

export function saveProjectEdit(form, projectList) {
    const newProjectName = getProjectNameFromForm(form);
    const previousProjectName = form.dataset.projectName;
    const project = findProject(projectList, previousProjectName);

    project.editName(newProjectName);
    events.emit("editProject", {oldName: previousProjectName, newName: newProjectName });
}

function getProjectNameFromForm(form) {
    const formData = new FormData(form);
    const project = Object.fromEntries(formData.entries());
    return project.name;
}