import React, { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    // Use requestAnimationFrame for smoother performance if needed, but simple state is fine for this
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Menghitung pergerakan parallax dan scale
  // Gambar akan sedikit membesar dan turun perlahan saat di-scroll ke bawah
  const imageScale = 1 + scrollY * 0.0003; 
  const imageTranslateY = scrollY * 0.4; 

  return (
    <section
      id="beranda"
      className="relative h-screen flex items-center justify-start overflow-hidden bg-navy"
    >
      {/* Background Image with Scroll Effect */}
      <div className="absolute inset-0 z-0 bg-navy">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7Nwh6UYU3MBO12eTXft0zyYUxnCx4P3pxwIkfjhcwwoc1i-N1aGRE38eq&s=10"
          alt="Virgin Coconut Oil Background"
          className="w-full h-full object-cover transition-transform duration-100 ease-out will-change-transform opacity-80"
          style={{
            transform: `translateY(${imageTranslateY}px) scale(${imageScale})`,
          }}
        />
        
        {/* Gradient gelap simpel dari kiri ke kanan agar teks sangat terbaca */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/50 to-transparent pointer-events-none"></div>
        
        {/* Gradient atas untuk transisi mulus dengan navbar */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-navy/80 to-transparent pointer-events-none"></div>
      </div>

      {/* Wave Separator untuk transisi elegan ke section bawah (bg-honeydew) */}
      <div className="absolute bottom-0 w-full overflow-hidden leading-[0] z-20">
        <svg
          className="relative block w-full h-[50px] md:h-[100px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
            className="fill-honeydew"
          ></path>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-32">
        <div className="max-w-2xl transform transition-transform duration-300" style={{ transform: `translateY(-${scrollY * 0.1}px)` }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-honeydew leading-tight mb-6 drop-shadow-lg">
            Kebaikan Alam dalam Tiap Tetes{" "}
            <span className="text-powder drop-shadow-md">VCO Murni</span>
          </h1>

          <p className="text-lg md:text-xl text-honeydew/90 mb-16 font-light leading-relaxed drop-shadow">
            Temukan ragam manfaat istimewa yang tercipta dari kelapa pilihan
            terbaik. Kami menghadirkan Virgin Coconut Oil (VCO) berkualitas
            premium yang diproses secara alami tanpa pemanasan, mencerminkan
            kekayaan alam Nusantara untuk kesehatan Anda.
          </p>

          {/* <button className="flex items-center justify-center gap-2 bg-powder hover:bg-white text-navy font-bold px-8 py-3.5 rounded shadow-[0_4px_14px_0_rgba(168,218,220,0.39)] transition-all transform hover:-translate-y-1">
            Jelajahi Produk Kami
            <ArrowRight className="w-5 h-5" />
          </button> */}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
