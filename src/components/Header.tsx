import React from 'react';
import useDarkMode from '../hooks/useDarkMode';

const Logo = () => (
  <div className="flex items-center space-x-3">
    <div className="logo-mark" aria-hidden>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
        <path d="M2 12l20-8-4 8 4 8-20-8z" fill="currentColor" />
      </svg>
    </div>
    <div>
      <div className="text-lg font-bold">Flight Explorer</div>
      <div className="text-xs text-gray-500 dark:text-gray-400">Search & track flights</div>
    </div>
  </div>
);

const Header: React.FC = () => {
  const { isDark, toggle } = useDarkMode();

  return (
    <header className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Logo />
          <div className="flex items-center">
            <button
              onClick={toggle}
              aria-label="Toggle dark mode"
              className="p-2 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            >
              {isDark ? '🌙' : '☀️'}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
