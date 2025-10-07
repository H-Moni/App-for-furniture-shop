
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[70vh] min-h-[500px] max-h-[700px] bg-cover bg-center text-white" style={{ backgroundImage: 'url(https://picsum.photos/seed/hero/1920/1080)' }}>
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative container mx-auto px-6 h-full flex flex-col justify-center items-start">
        <h1 className="font-display text-4xl md:text-6xl font-bold max-w-2xl leading-tight">
          Crafting Comfort,
          <br />
          Designing Dreams.
        </h1>
        <p className="mt-4 max-w-lg text-lg text-stone-200">
          Discover timeless furniture, handcrafted from the finest timber to bring warmth and elegance into your home.
        </p>
        <div className="mt-8 flex gap-4">
          <a href="#products" className="bg-white text-stone-900 px-8 py-3 rounded-md font-semibold hover:bg-stone-200 transition-all duration-300">
            Explore Collection
          </a>
          <a href="#assistant" className="border border-white text-white px-8 py-3 rounded-md font-semibold hover:bg-white hover:text-stone-900 transition-all duration-300">
            AI Style Assistant
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
