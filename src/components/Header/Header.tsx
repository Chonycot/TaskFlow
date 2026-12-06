
import classes from './Header.module.scss';
import { NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { toggleThemeAction } from '../../feature/themeList';
import type { AppDispatch, RootState } from '../../store';

export const Header = () => {
    const dispatch = useDispatch<AppDispatch>();
    const currentTheme = useSelector(
        (state: RootState) => state.themeList.theme
    );

    const getActiveClass = ({ isActive }: { isActive: boolean }): string => {
        return isActive
            ? `${classes.active} ${classes.link}`
            : classes.link;
    };

    return (
        <header
            className={classes.header}
            style={{
                backgroundColor: currentTheme.colors.backgroudPrimary,
            }}
        >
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
