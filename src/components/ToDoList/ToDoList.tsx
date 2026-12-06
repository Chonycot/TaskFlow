
import type { ToDo } from '../../models/todo-items';
import { ToDoListItem } from './ToDoListItem/ToDoListItem';
import './ToDoList.scss';

type ToDoListProps = {
    todos: ToDo[];
    updateToDo: (todo: ToDo) => void;
    deleteToDo: (todo: ToDo) => void;
};

export const ToDoList = ({
    todos,
    updateToDo,
    deleteToDo
}: ToDoListProps) => {
    const activeTodos = todos.filter((item) => !item.isDone);
    const completedTodos = todos.filter((item) => item.isDone);

    return (
        <div className="todo-container">
            <ul className="todo-list failed">
                {activeTodos.map((item) => (
                    <ToDoListItem
                        key={item.id}
                        toDoItem={item}
                        updateToDo={updateToDo}
                        deleteToDo={deleteToDo}
                    />
                ))}
            </ul>

            <ul className="todo-list completed">
                {completedTodos.map((item) => (
                    <ToDoListItem
                        key={item.id}
                        toDoItem={item}
                        updateToDo={updateToDo}
                        deleteToDo={deleteToDo}
                    />
                ))}
            </ul>
        </div>
    );
};
