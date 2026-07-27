import React from 'react';
import { ShoppingCart } from 'lucide-react';

const ProductSection = () => {
  const products = [
    {
      id: 1,
      name: "VCO Murni 100ml",
      price: "Rp 35.000",
      description: "Kemasan praktis untuk dibawa bepergian. Cocok untuk perawatan kulit dan rambut harian.",
      image: "https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: 2,
      name: "VCO Murni 250ml",
      price: "Rp 75.000",
      description: "Ukuran ideal untuk konsumsi keluarga. Menjaga imunitas tubuh dengan dosis harian.",
      image: "https://images.unsplash.com/photo-1611078713589-94f7808fb531?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: 3,
      name: "VCO Murni 500ml",
      price: "Rp 140.000",
      description: "Pilihan paling hemat. Sangat cocok untuk kebutuhan memasak dan suplemen harian keluarga.",
      image: "https://images.unsplash.com/photo-1574684992576-928929e79430?q=80&w=600&auto=format&fit=crop"
    }
  ];

  return (
    <section id="produk" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Produk Kami</h2>
          <div className="w-24 h-1 bg-powder mx-auto rounded mb-6"></div>
          <p className="text-navy/70 max-w-2xl mx-auto text-lg">
            Berbagai pilihan ukuran Virgin Coconut Oil sesuai dengan kebutuhan harian Anda.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-honeydew rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-steel/10 group">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-navy text-powder px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                  Terlaris
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-navy">{product.name}</h3>
                  <span className="text-lg font-extrabold text-steel">{product.price}</span>
                </div>
                <p className="text-navy/70 mb-6 line-clamp-2">
                  {product.description}
                </p>
                <button className="w-full flex items-center justify-center gap-2 bg-powder hover:bg-steel text-navy hover:text-white font-semibold py-3 rounded-lg transition-colors">
                  <ShoppingCart className="w-5 h-5" />
                  Beli Sekarang
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
