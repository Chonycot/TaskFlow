
import classes from './Header.module.scss';
import { NavLink } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import { toggleThemeAction } from '../../feature/themeList';
import type { AppDispatch } from '../../store';

export const Header = () => {
    const dispatch = useDispatch<AppDispatch>();

    const getActiveClass = ({ isActive }: { isActive: boolean }): string => {
        return isActive
            ? `${classes.active} ${classes.link}`
            : classes.link;
    };

    return (
        <header className={classes.header}>
            <div className={classes.container}>
                <NavLink to="/" className={getActiveClass}>
                    ToDo
                </NavLink>

                <NavLink to="/list" className={getActiveClass}>
                    List
                </NavLink>

                <div className={classes.toggleButton}>
                    <button
                        type="button"
                        onClick={() => dispatch(toggleThemeAction())}
                        aria-label="Переключить тему"
                    >
                        Toggle
                    </button>
                </div>
            </div>
        </header>
    );
};
