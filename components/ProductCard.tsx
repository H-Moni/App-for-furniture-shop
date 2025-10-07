
import React from 'react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white group rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-stone-200">
      <div className="overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-display font-bold text-stone-800">{product.name}</h3>
        <p className="text-stone-500 text-sm mt-1">{product.category}</p>
        <p className="mt-4 text-stone-600 text-sm leading-relaxed">{product.description}</p>
        <div className="mt-6 flex justify-between items-center">
          <span className="text-2xl font-display font-bold text-stone-900">${product.price}</span>
          <a href="#" className="text-sm font-semibold text-stone-800 hover:text-stone-900 transition-colors">
            View Details &rarr;
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
