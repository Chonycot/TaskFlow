
import { createHashRouter } from 'react-router-dom';

import { Layout } from './layouts/Layout';
import { ToDoListPage } from './pages/ToDoListPage';
import { ViewList } from './pages/ViewList';
import { ViewListItem } from './pages/ViewListItem';
import { NotFound } from './pages/404';

export const router = createHashRouter([
    {
        path: '/',
        element: <Layout />,
        errorElement: <NotFound />,
        children: [
            {
                index: true,
                element: <ToDoListPage />,
            },
            {
                path: 'list',
                element: <ViewList />,
            },
            {
                path: 'list/:id',
                element: <ViewListItem />,
            },
        ],
    },
    {
        path: '*',
        element: <NotFound />,
    },
]);
