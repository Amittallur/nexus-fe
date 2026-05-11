import React from 'react';

const Button = ({ children, type = 'button', variant = 'primary', className = '', ...props }) => {
  const baseStyle = "w-full py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-300";
  
  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500 shadow-sm shadow-indigo-600/30 hover:shadow-indigo-600/50",
    secondary: "bg-white text-gray-700 border-gray-200 hover:bg-gray-50 hover:text-gray-900 focus:ring-indigo-500 shadow-sm",
    outline: "bg-transparent text-indigo-600 border-indigo-600 hover:bg-indigo-50 focus:ring-indigo-500",
  };

  return (
    <button
      type={type}
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
