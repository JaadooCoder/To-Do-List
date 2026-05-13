import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-800 mt-auto py-6 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          &copy; {new Date().getFullYear()} Todo List. Built with React & Spring Boot.
        </p>
      </div>
    </footer>
  );
};

export default Footer;