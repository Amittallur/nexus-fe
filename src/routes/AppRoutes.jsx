import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';

// Layouts & Protection
import ProtectedRoute from './ProtectedRoute';
import MainLayout from '../layouts/MainLayout';

// Public Pages
import Login from '../pages/Login/Login';
import Register from '../pages/Register/Register';

// Protected Pages
import Dashboard from '../pages/Dashboard/Dashboard';

// Error handling & 404
import GlobalError from '../components/common/GlobalError';
import NotFound from '../pages/404/NotFound';

export const router = createBrowserRouter([
  {
    // Root level error boundary catches everything
    errorElement: <GlobalError />,
    children: [
      {
        path: '/login',
        element: <Login />,
      },
      {
        path: '/register',
        element: <Register />,
      },
      {
        // Protected routes wrapper
        element: <ProtectedRoute />,
        children: [
          {
            element: <MainLayout />,
            children: [
              {
                index: true,
                element: <Navigate to="/dashboard" replace />,
              },
              {
                path: '/dashboard',
                element: <Dashboard />,
              },
              // Add more protected dashboard routes here
            ],
          },
        ],
      },
      {
        // Catch-all route for 404 Not Found
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);
