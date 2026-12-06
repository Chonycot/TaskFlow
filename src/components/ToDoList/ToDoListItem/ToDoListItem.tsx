
import type { ToDo } from '../../../models/todo-items';

import {
    ToDoItem,
    ToDoItemControl,
    ToDoItemControls,
    ToDoItemText
} from './toDoListItem.styled';

import checkIcon from '../../../assets/images/check.png';
import uncheckIcon from '../../../assets/images/uncheck.png';
import trashIcon from '../../../assets/images/trash.png';

type ToDoListItemProps = {
    toDoItem: ToDo;
    updateToDo: (todo: ToDo) => void;
    deleteToDo: (todo: ToDo) => void;
};

export const ToDoListItem = ({
    toDoItem,
    updateToDo,
    deleteToDo
}: ToDoListItemProps) => {
    return (
        <ToDoItem>
            <ToDoItemText>{toDoItem.text}</ToDoItemText>

            <ToDoItemControls>
                <ToDoItemControl
                    type="button"
                    icon={trashIcon}
                    aria-label="Удалить задачу"
                    onClick={() => deleteToDo(toDoItem)}
                />

                <ToDoItemControl
                    type="button"
                    icon={toDoItem.isDone ? checkIcon : uncheckIcon}
                    aria-label={
                        toDoItem.isDone
                            ? 'Отметить задачу как невыполненную'
                            : 'Отметить задачу как выполненную'
                    }
                    aria-pressed={toDoItem.isDone}
                    onClick={() => updateToDo(toDoItem)}
                />
            </ToDoItemControls>
        </ToDoItem>
    );
};
