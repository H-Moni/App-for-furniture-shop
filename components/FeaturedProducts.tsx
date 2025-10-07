
import React from 'react';
import { PRODUCTS } from '../constants';
import ProductCard from './ProductCard';

const FeaturedProducts: React.FC = () => {
  const featured = PRODUCTS.slice(0, 3);

  return (
    <section id="products" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-display font-bold text-stone-800">Featured Products</h2>
          <p className="text-stone-600 mt-2 max-w-2xl mx-auto">
            Handpicked for their exceptional design and quality. Explore the pieces that define our collection.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
