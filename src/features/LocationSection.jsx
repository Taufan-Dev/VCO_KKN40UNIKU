import React from "react";
import { MapPin, Navigation } from "lucide-react";

const LocationSection = () => {
  return (
    <section id="lokasi" className="py-24 bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-honeydew mb-4">
            Lokasi Kami
          </h2>
          <div className="w-24 h-1 bg-powder mx-auto rounded mb-6"></div>
          <p className="text-honeydew/70 max-w-2xl mx-auto text-lg">
            Kunjungi pusat produksi kami untuk melihat langsung proses pembuatan
            VCO berkualitas.
          </p>
        </div>

        <div className="bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="lg:w-1/3 p-8 md:p-12 bg-steel flex flex-col justify-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-powder mb-6">
              <MapPin className="w-8 h-8 text-navy" />
            </div>
            <h3 className="text-2xl font-bold text-honeydew mb-4">
              Pusat Produksi VCO
            </h3>
            <p className="text-honeydew/80 leading-relaxed mb-8">
              Jalan Raya Desa Binaan No. 40, Kecamatan Kuningan, Kabupaten
              Kuningan, Jawa Barat 45511.
            </p>
            <button className="flex items-center justify-center gap-2 bg-navy hover:bg-navy/80 text-honeydew font-semibold py-3 px-6 rounded-lg transition-colors w-fit">
              <Navigation className="w-5 h-5" />
              Buka di Google Maps
            </button>
          </div>

          <div className="lg:w-2/3 h-[400px] lg:h-auto relative">
            {/* Embedded Google Map Placeholder */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d3153.3344884781677!2d108.4867408447052!3d-7.3397857283745696!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sid!2sid!4v1785124222121!5m2!1sid!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale contrast-125 opacity-90"
              title="Google Maps Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
