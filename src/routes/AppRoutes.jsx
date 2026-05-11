import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';

// Layouts & Protection
import ProtectedRoute from './ProtectedRoute';
import MainLayout from '../layouts/MainLayout';

// Public Pages
import Login from '../pages/Login/Login';
import Register from '../pages/Register/Register';
import ForgotPassword from '../pages/ForgotPassword/ForgotPassword';
import ResetPassword from '../pages/ResetPassword/ResetPassword';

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
        path: '/forgot-password',
        element: <ForgotPassword />,
      },
      {
        path: '/reset-password/:token',
        element: <ResetPassword />,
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
