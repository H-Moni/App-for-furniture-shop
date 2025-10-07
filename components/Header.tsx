
import React from 'react';
import { LogoIcon } from './icons/LogoIcon';

const Header: React.FC = () => {
  return (
    <header className="bg-stone-50/80 backdrop-blur-md sticky top-0 z-50 border-b border-stone-200">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="flex items-center gap-3 text-stone-800 hover:text-stone-900 transition-colors">
          <LogoIcon className="w-8 h-8" />
          <span className="font-display text-xl font-bold tracking-tight">
            Hiramoni's Timber & Furniture
          </span>
        </a>
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#products" className="text-stone-600 hover:text-stone-900 transition-colors">Products</a>
          <a href="#categories" className="text-stone-600 hover:text-stone-900 transition-colors">Categories</a>
          <a href="#about" className="text-stone-600 hover:text-stone-900 transition-colors">About</a>
          <a href="#contact" className="bg-stone-800 text-white px-4 py-2 rounded-md hover:bg-stone-900 transition-all duration-300 text-sm font-medium">
            Contact Us
          </a>
        </nav>
        <button className="md:hidden text-stone-800">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
