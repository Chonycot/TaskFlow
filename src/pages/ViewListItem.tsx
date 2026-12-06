
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

import { NotFound } from './404';
import type { RootState } from '../store';

export const ViewListItem = () => {
    const { id } = useParams();

    const todo = useSelector(
        (state: RootState) =>
            state.todoList.todos.find((item) => item.id === id)
    );

    if (!todo) {
        return <NotFound />;
    }

    return (
        <div className="container">
            <h1>{todo.text}</h1>
        </div>
    );
};
