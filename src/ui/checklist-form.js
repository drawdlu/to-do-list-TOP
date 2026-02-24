import { createContainer, createInputFormField, createButtonField, addRequired } from "./helpers";

export function createChecklistForm(task) {
    const container = createContainer("checklist-form");
    const form = document.createElement("form");
    form.dataset.taskName = task.title.value;
    const input = createInputFormField("value", "text", "Checklist Item: ");
    const button = createButtonField("add-checklist-item", "Add Item");

    addRequired(input);
    container.append(form);
    form.append(input, button);

    return container;
}

export function clearCheckListInput() {
    const checkListInput = document.querySelector(".checklist-form form input");
    checkListInput.value = "";
}