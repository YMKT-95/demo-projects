import React from 'react';
import { PageType } from '../App';

interface NavbarProps {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage }) => {
  return (
    <nav className="glass sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex flex-col">
            <h2 className="text-2xl font-bold text-primary-500">PixelForge</h2>
            <span className="text-sm text-gray-600">Digital Product Studio</span>
          </div>
          
          <div className="flex space-x-8">
            <button
              onClick={() => setCurrentPage('dashboard')}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                currentPage === 'dashboard'
                  ? 'bg-primary-500 text-white shadow-lg'
                  : 'text-gray-600 hover:text-primary-500 hover:bg-primary-50'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setCurrentPage('playground')}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                currentPage === 'playground'
                  ? 'bg-primary-500 text-white shadow-lg'
                  : 'text-gray-600 hover:text-primary-500 hover:bg-primary-50'
              }`}
            >
              Playground
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
