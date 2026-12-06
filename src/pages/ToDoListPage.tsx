
import { useDispatch, useSelector } from 'react-redux';

import { Form } from '../components/Form/Form';
import { ToDoList } from '../components/ToDoList/ToDoList';
import type { ToDo } from '../models/todo-items';
import type { RootState, AppDispatch } from '../store';

import {
    createAction,
    deleteAction,
    updateAction
} from '../feature/todoList';

export const ToDoListPage = () => {
    const todoList = useSelector(
        (state: RootState) => state.todoList.todos
    );

    const dispatch = useDispatch<AppDispatch>();

    const createNewToDo = (text: string) => {
        dispatch(createAction(text));
    };

    const updateToDo = (todo: ToDo) => {
        dispatch(updateAction(todo));
    };

    const deleteToDo = (todo: ToDo) => {
        dispatch(deleteAction(todo));
    };

    return (
        <>
            <Form createNewToDo={createNewToDo} />
            <ToDoList
                todos={todoList}
                updateToDo={updateToDo}
                deleteToDo={deleteToDo}
            />
        </>
    );
};
