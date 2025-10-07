
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-1/2">
          <img src="https://picsum.photos/seed/workshop/800/600" alt="Craftsman at work" className="rounded-lg shadow-xl" />
        </div>
        <div className="lg:w-1/2">
          <h2 className="text-4xl font-display font-bold text-stone-800">A Legacy of Craftsmanship</h2>
          <p className="text-stone-600 mt-4 leading-relaxed">
            Hiramoni's Timber & Furniture was born from a passion for authentic woodworking and timeless design. For over three generations, our family has been dedicated to sourcing the highest quality timber and transforming it into furniture that tells a story.
          </p>
          <p className="text-stone-600 mt-4 leading-relaxed">
            We believe that furniture should be more than just functional; it should be a source of joy and beauty in your daily life. Each piece is meticulously crafted by our skilled artisans, ensuring it not only looks stunning but is built to last for generations to come.
          </p>
          <a href="#" className="mt-6 inline-block text-stone-800 font-semibold hover:text-stone-900 transition-colors">
            Our Story &rarr;
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
