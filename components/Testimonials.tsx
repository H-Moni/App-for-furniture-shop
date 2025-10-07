
import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-stone-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-display font-bold text-stone-800">What Our Customers Say</h2>
          <p className="text-stone-600 mt-2 max-w-2xl mx-auto">
            We're proud to build furniture that our customers love and cherish.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-sm border border-stone-200">
              <p className="text-stone-600 italic">"{testimonial.quote}"</p>
              <div className="mt-6">
                <p className="font-bold text-stone-800">{testimonial.author}</p>
                <p className="text-sm text-stone-500">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
