import React from 'react';
import { ShieldCheck, Leaf, Droplets } from 'lucide-react';

const AboutSection = () => {
  const features = [
    {
      icon: <Leaf className="w-8 h-8 text-powder" />,
      title: "100% Organik",
      description: "Terbuat dari kelapa pilihan yang ditanam secara organik oleh petani lokal desa binaan kami."
    },
    {
      icon: <Droplets className="w-8 h-8 text-powder" />,
      title: "Cold Pressed",
      description: "Diekstraksi tanpa proses pemanasan untuk menjaga nutrisi dan vitamin alami kelapa tetap utuh."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-powder" />,
      title: "Kualitas Premium",
      description: "Diproses dengan standar kebersihan tinggi menghasilkan VCO yang jernih, harum, dan kaya manfaat."
    }
  ];

  return (
    <section id="tentang" className="py-24 bg-honeydew">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Tentang Kami</h2>
          <div className="w-24 h-1 bg-powder mx-auto rounded"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-xl">
              <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7Nwh6UYU3MBO12eTXft0zyYUxnCx4P3pxwIkfjhcwwoc1i-N1aGRE38eq&s=10" 
                alt="Tentang VCO KKN UNIKU" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-navy text-honeydew p-6 rounded-xl shadow-lg border-2 border-powder hidden md:block">
              <p className="text-3xl font-bold text-powder mb-1">KKN 40</p>
              <p className="font-medium">Universitas Kuningan</p>
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-navy mb-6">Memberdayakan Potensi Alam Desa</h3>
            <p className="text-navy/80 text-lg leading-relaxed mb-6">
              Program KKN 40 Universitas Kuningan hadir untuk memaksimalkan potensi alam yang ada. Melalui pendampingan dan inovasi, kami memproduksi Virgin Coconut Oil (VCO) yang tidak hanya bernilai ekonomi tinggi, tetapi juga membawa segudang manfaat kesehatan.
            </p>
            <p className="text-navy/80 text-lg leading-relaxed mb-8">
              Kami percaya bahwa alam telah menyediakan yang terbaik. Oleh karena itu, setiap botol VCO kami diproses dengan penuh dedikasi tanpa tambahan bahan kimia sintetis.
            </p>
            
            <button className="bg-steel hover:bg-navy text-honeydew font-semibold px-6 py-3 rounded shadow transition-colors">
              Pelajari Lebih Lanjut
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-md border border-steel/10 hover:shadow-lg transition-shadow text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-navy mb-6">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-navy mb-3">{feature.title}</h4>
              <p className="text-navy/70 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
