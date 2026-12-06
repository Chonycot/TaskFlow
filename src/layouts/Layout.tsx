
import { Outlet } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { useSelector } from 'react-redux';

import { Header } from '../components/Header/Header';
import { GlobalStyle } from '../styles/GlobalStyle';
import type { RootState } from '../store';

export const Layout = () => {
    const currentTheme = useSelector(
        (state: RootState) => state.themeList.theme
    );

    return (
        <ThemeProvider theme={currentTheme}>
            <GlobalStyle />
            <Header />
            <Outlet />
        </ThemeProvider>
    );
};
