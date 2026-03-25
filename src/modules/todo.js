import { parse, isPast } from "date-fns";
import { events } from "./pubsub";

export default function createToDoItem(title, description, dueDate, notes = "") {
    let completed = false;
    let priority = [ "low", "medium", "high"];
    let priorityIndex = 0;

    const toggle = () => { completed = !completed};

    const togglePriority = () => {
        priorityIndex = (priorityIndex + 1) % priority.length;
    };

    const getPriority = () => {
        return priority[priorityIndex];
    }

    const todo =  { 
        title: createText(title),
        description: createText(description),
        notes: createText(notes),
        checklist: createChecklist(),
        dueDate: createDate(dueDate),
        get completed() { return completed; },
        get priority() { return priority[priorityIndex]; },
        toggle,
        togglePriority,
        getPriority
    };

    events.emit("createToDo", todo);

    return todo;
}

function createDate(initialValue) {
    let value = parse(initialValue, "yyyy-MM-d", new Date());

    const edit = (newValue) => ( value = newValue );

    const overdue = () => ( isPast(value) );

    return {
        get value() { return value; },
        edit,
        overdue
    }
}

function createText(initialValue = "") {
    let value = initialValue;
    const edit = (newValue) => ( value = newValue );

    return {
        get value() { return value; }, 
        edit
    };
}

function createChecklist() {
    let values = [];
    let currentID = 0;

    const add = (value) => { values.push(createChecklistItem(value, currentID++)) };

    const remove = (value) => { 
        const valueIndex = values.indexOf(value);
        values.splice(valueIndex, 1);
    };

    const findItemFromID = (id) => {
        return searchList(id, 0, values.length - 1)
    }

    const searchList = (idValue, start, end) => {
        let mid = Math.trunc((start + end) / 2);

        if ( start > end) {
            return null;
        }

        if ( values[mid].id == idValue) {
            return values[mid];
        } else if ( values[mid].id < idValue) {
            start = mid + 1;
        } else {
            end = mid - 1;
        }

        return searchList(idValue, start, end);
    }

    return {
        get values() { return [...values]; },
        add,
        remove,
        findItemFromID
    };
}

function createChecklistItem(initialValue, itemID) {
    let completed = false;
    let value = initialValue;
    const id = itemID;

    const toggle = () => { completed = !completed };

    const edit = (newValue) => { value = newValue };

    const checkListItem =  {
        get value() { return value; },
        get completed() { return completed; },
        get id() { return id; },
        edit,
        toggle
    };

    events.emit("createCheckListItem", checkListItem);

    return checkListItem;
}