import { createBrowserRouter } from 'react-router-dom';


import Home from '../pages/Home';
import Pillbox from '../pages/Pillbox';
import Schedule from '../pages/Schedule';
import History from '../pages/History';
import Login from '../pages/Login';
import Register from '../pages/Register';
import ProtectedRoute from './ProtectedRoute';
import MainLayout from '../layout/MainLayout';
import AuthLayout from '../layout/AuthLayout';

const router = createBrowserRouter([
  {
        element: <AuthLayout />,
        children: [
            {
                path: '/login',
                element: <Login />,
            },
            {
                path: '/register',
                element: <Register />,
            },
        ],
    },
    {
        element: <ProtectedRoute />,
        children: [
            {
                element: <MainLayout />,
                children: [
                    {
                        path: '/',
                        element: <Home />,
                    },
                    {
                        path: '/pillbox',
                        element: <Pillbox />,
                    },
                    {
                        path: '/schedule',
                        element: <Schedule />,
                    },
                    {
                        path: '/history',
                        element: <History />,
                    }
                ],
            },
        ],
    },

]);

export default router;