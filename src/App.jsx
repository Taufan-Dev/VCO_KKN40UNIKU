import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './features/HeroSection';
import AboutSection from './features/AboutSection';
import ProductSection from './features/ProductSection';
import LocationSection from './features/LocationSection';
import ContactSection from './features/ContactSection';
import Footer from './components/Footer';
import './index.css';

function App() {
  return (
    <div className="min-h-screen bg-honeydew text-navy font-sans selection:bg-powder selection:text-navy">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProductSection />
        <LocationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
