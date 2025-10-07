
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedProducts from './components/FeaturedProducts';
import Categories from './components/Categories';
import About from './components/About';
import Testimonials from './components/Testimonials';
import StyleAssistant from './components/StyleAssistant';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-stone-50 text-stone-800 antialiased">
      <Header />
      <main>
        <Hero />
        <FeaturedProducts />
        <Categories />
        <About />
        <StyleAssistant />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default App;
