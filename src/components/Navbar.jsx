import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-navy/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="w-10 h-10 bg-powder rounded-lg flex items-center justify-center">
              <ShoppingBag className="text-navy w-6 h-6" />
            </div>
            <span className={`font-bold text-2xl tracking-tight ${isScrolled ? 'text-honeydew' : ''} md:${isScrolled ? 'text-honeydew' : 'text-navy'} text-honeydew`}>
              VCO<span className="text-powder">Murni</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#beranda" className={`font-medium transition-colors hover:text-powder ${isScrolled ? 'text-honeydew' : 'text-honeydew'}`}>Beranda</a>
            <a href="#tentang" className={`font-medium transition-colors hover:text-powder ${isScrolled ? 'text-honeydew/80' : 'text-honeydew/80'}`}>Tentang</a>
            <a href="#produk" className={`font-medium transition-colors hover:text-powder ${isScrolled ? 'text-honeydew/80' : 'text-honeydew/80'}`}>Produk</a>
            <a href="#lokasi" className={`font-medium transition-colors hover:text-powder ${isScrolled ? 'text-honeydew/80' : 'text-honeydew/80'}`}>Lokasi</a>
            <a href="#kontak" className={`font-medium transition-colors hover:text-powder ${isScrolled ? 'text-honeydew/80' : 'text-honeydew/80'}`}>Kontak</a>
          </div>

          <div className="hidden md:flex">
            <a href="#produk" className="bg-powder hover:bg-white text-navy font-semibold px-6 py-2.5 rounded-full shadow-md transition-all transform hover:-translate-y-0.5">
              Pesan Sekarang
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className={`focus:outline-none ${isScrolled ? 'text-honeydew' : 'text-honeydew'}`}
            >
              {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-navy border-t border-steel/30 absolute w-full left-0 top-full shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <a href="#beranda" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-honeydew font-medium hover:bg-steel/20 rounded-md">Beranda</a>
            <a href="#tentang" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-honeydew/80 font-medium hover:bg-steel/20 rounded-md">Tentang</a>
            <a href="#produk" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-honeydew/80 font-medium hover:bg-steel/20 rounded-md">Produk</a>
            <a href="#lokasi" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-honeydew/80 font-medium hover:bg-steel/20 rounded-md">Lokasi</a>
            <a href="#kontak" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-honeydew/80 font-medium hover:bg-steel/20 rounded-md">Kontak</a>
            <a href="#produk" onClick={() => setIsMenuOpen(false)} className="block w-full text-center mt-4 bg-powder hover:bg-white text-navy font-bold px-6 py-3 rounded-full shadow-md transition-all">
              Pesan Sekarang
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
