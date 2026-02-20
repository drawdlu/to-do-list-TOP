import { events } from "./pubsub";

export function createProject(projectName) {
    let name = projectName;
    let list = [];

    const editName = (newName) => { name = newName };

    const addItem = (newToDo) => { list.push(newToDo) };

    const removeItem = (toDoName) => {
        const toDoItem = getToDoFromName(toDoName);
        const itemIndex = list.indexOf(toDoItem);
        list.splice(itemIndex, 1);
    }

    const getToDoFromName = (toDoName) => {
        const listTitles = getTitlesAsList();
        const indexOfToDo = listTitles.indexOf(toDoName);

        return list[indexOfToDo];
    }

    const taskNameExists = (toDoName) => {
        const listTitles = getTitlesAsList();
        const indexOfToDo = listTitles.indexOf(toDoName);

        if ( indexOfToDo === -1 ) {
            return false;
        }

        return true;
    }

    const getTitlesAsList = () => {
        return list.map( (toDo) => toDo.title.value );
    }
    
    const project =  {
        get name () { return name; },
        get list() { return [...list] },
        editName,
        addItem,
        removeItem,
        getToDoFromName,
        taskNameExists
    };

    events.emit("createNewProject", project);

    return project;
}

export function removeTask(data) { 
    const project = data.project;
    const title = data.taskTitle;

    project.removeItem(title);
}