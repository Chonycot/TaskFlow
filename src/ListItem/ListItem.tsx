
import { Link } from 'react-router-dom';

import type { ToDo } from '../models/todo-items';
import classes from './ListItem.module.scss';

type ListItemProps = {
    todo: ToDo;
};

export const ListItem = ({ todo }: ListItemProps) => {
    return (
        <Link
            className={`${classes.link} ${todo.isDone ? classes.done : classes.notDone}`}
            to={`/app/list/${todo.id}`}
        >
            {todo.text}
        </Link>
    );
};
