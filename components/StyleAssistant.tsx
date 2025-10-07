
import React, { useState } from 'react';
import { getStyleRecommendations } from '../services/geminiService';
import { PRODUCTS } from '../constants';
import type { Product } from '../types';
import ProductCard from './ProductCard';
import { SparklesIcon } from './icons/SparklesIcon';

const StyleAssistant: React.FC = () => {
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) {
      setError("Please describe your style.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setRecommendations([]);

    try {
      const recommendedNames = await getStyleRecommendations(userInput, PRODUCTS);
      const recommendedProducts = PRODUCTS.filter(p => recommendedNames.includes(p.name));
      setRecommendations(recommendedProducts);
      if (recommendedProducts.length === 0) {
        setError("I couldn't find a perfect match. Try describing your style differently!");
      }
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="assistant" className="py-20 bg-stone-800 text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <SparklesIcon className="w-12 h-12 mx-auto mb-4 text-stone-300" />
          <h2 className="text-4xl font-display font-bold">AI Style Assistant</h2>
          <p className="text-stone-300 mt-2">
            Struggling to find the right piece? Describe your room's vibe, and our AI designer will suggest the perfect furniture from our collection.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="max-w-xl mx-auto flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="e.g., 'a cozy, rustic living room...'"
            className="w-full px-4 py-3 rounded-md bg-stone-700 border border-stone-600 focus:ring-2 focus:ring-white focus:outline-none transition-all"
            disabled={isLoading}
          />
          <button
            type="submit"
            className="bg-white text-stone-900 px-8 py-3 rounded-md font-semibold hover:bg-stone-200 transition-all duration-300 disabled:bg-stone-400 disabled:cursor-not-allowed flex items-center justify-center"
            disabled={isLoading}
          >
            {isLoading ? (
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-stone-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : 'Get Ideas'}
          </button>
        </form>

        <div className="mt-12">
          {error && <p className="text-center text-red-400">{error}</p>}
          {recommendations.length > 0 && (
            <div>
              <h3 className="text-2xl font-display font-bold text-center mb-8">Here are some ideas for you:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {recommendations.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default StyleAssistant;
