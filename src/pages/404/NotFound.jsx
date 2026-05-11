import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 font-sans text-center">
      <div className="relative">
        <h1 className="text-9xl font-extrabold text-indigo-100 tracking-tighter">404</h1>
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-2xl font-bold text-gray-800 tracking-tight">Page not found</p>
        </div>
      </div>
      
      <p className="mt-4 text-gray-500 max-w-md mx-auto">
        Sorry, the page you are looking for doesn't exist or has been moved. 
        Please double-check the URL or return to the dashboard.
      </p>

      <div className="mt-8">
        <Link 
          to="/" 
          className="inline-flex items-center px-6 py-3 text-base font-medium rounded-xl shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 shadow-indigo-600/30"
        >
          <svg className="mr-2 -ml-1 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
          </svg>
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
