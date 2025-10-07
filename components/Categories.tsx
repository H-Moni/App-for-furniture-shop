
import React from 'react';
import { CATEGORIES } from '../constants';
import CategoryCard from './CategoryCard';

const Categories: React.FC = () => {
  return (
    <section id="categories" className="py-20 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-display font-bold text-stone-800">Shop by Category</h2>
          <p className="text-stone-600 mt-2 max-w-2xl mx-auto">
            Find the perfect piece for every room in your home.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {CATEGORIES.map((category) => (
            <CategoryCard key={category.name} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
