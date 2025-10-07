
import React from 'react';
import type { Category } from '../types';

interface CategoryCardProps {
  category: Category;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <a href="#" className="relative group rounded-lg overflow-hidden h-96 block shadow-md hover:shadow-2xl transition-shadow duration-300">
      <img src={category.imageUrl} alt={category.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-6">
        <h3 className="text-2xl font-display font-bold text-white">{category.name}</h3>
        <p className="text-white/80 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">Explore Now &rarr;</p>
      </div>
    </a>
  );
};

export default CategoryCard;
