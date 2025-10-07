
import React from 'react';
import { LogoIcon } from './icons/LogoIcon';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-stone-900 text-stone-300">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
             <a href="#" className="flex items-center gap-3 text-white">
              <LogoIcon className="w-8 h-8" />
              <span className="font-display text-xl font-bold tracking-tight">
                Hiramoni's
              </span>
            </a>
            <p className="mt-4 text-sm text-stone-400">
              Crafting timeless furniture for the modern home since 1978.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white tracking-wider uppercase">Shop</h4>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">Living Room</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bedroom</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Dining</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Office</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white tracking-wider uppercase">About</h4>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Craftsmanship</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white tracking-wider uppercase">Connect</h4>
             <div className="flex space-x-4 mt-4">
              {/* Add social icons here */}
            </div>
            <p className="text-sm mt-4">Email: contact@hiramoni.com</p>
            <p className="text-sm">Phone: (123) 456-7890</p>
          </div>
        </div>
        <div className="mt-12 border-t border-stone-800 pt-8 text-center text-sm text-stone-500">
          <p>&copy; {new Date().getFullYear()} Hiramoni's Timber & Furniture. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
