
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { ToDo } from '../models/todo-items';
import { v4 as uuid } from 'uuid';

export interface TodoState {
    todos: ToDo[];
}

const initialState: TodoState = {
    todos: [],
};

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        createAction: (state, action: PayloadAction<string>) => {
            const text = action.payload.trim();

            if (!text) {
                return;
            }

            const newToDo: ToDo = {
                id: uuid(),
                text,
                isDone: false,
            };

            state.todos.push(newToDo);
        },

        updateAction: (state, action: PayloadAction<ToDo>) => {
            const todo = state.todos.find(
                (item) => item.id === action.payload.id
            );

            if (todo) {
                todo.isDone = !todo.isDone;
            }
        },

        deleteAction: (state, action: PayloadAction<ToDo>) => {
            state.todos = state.todos.filter(
                (todo) => todo.id !== action.payload.id
            );
        },
    },
});

export const {
    createAction,
    updateAction,
    deleteAction,
} = todoSlice.actions;

export default todoSlice.reducer;
