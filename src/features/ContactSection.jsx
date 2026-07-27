import React from 'react';
import { Phone, Mail } from 'lucide-react';

const ContactSection = () => {
  return (
    <section id="kontak" className="py-24 bg-honeydew">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-steel/10">
          <div className="grid lg:grid-cols-2">
            
            <div className="p-10 md:p-16">
              <h2 className="text-3xl font-bold text-navy mb-4">Hubungi Kami</h2>
              <div className="w-16 h-1 bg-powder rounded mb-8"></div>
              <p className="text-navy/70 mb-10 text-lg">
                Punya pertanyaan mengenai produk VCO kami? Atau tertarik untuk menjadi reseller? Jangan ragu untuk menghubungi kami melalui form di bawah ini.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-powder/20 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-navy" />
                  </div>
                  <div>
                    <p className="text-sm text-navy/50 font-medium">WhatsApp / Telepon</p>
                    <p className="text-lg font-bold text-navy">+62 812 3456 7890</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-powder/20 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-navy" />
                  </div>
                  <div>
                    <p className="text-sm text-navy/50 font-medium">Email</p>
                    <p className="text-lg font-bold text-navy">vcomurni.kkn40@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-powder/20 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-navy"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                  </div>
                  <div>
                    <p className="text-sm text-navy/50 font-medium">Instagram</p>
                    <p className="text-lg font-bold text-navy">@vcokkn40uniku</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-steel p-10 md:p-16 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-honeydew mb-6">Beli Secara Online</h3>
              <p className="text-honeydew/90 mb-10 text-lg leading-relaxed">
                Produk VCO Murni KKN 40 UNIKU juga tersedia di berbagai marketplace kesayangan Anda. Belanja lebih mudah dengan berbagai promo gratis ongkir!
              </p>
              
              <div className="space-y-5">
                {/* Shopee Button */}
                <a href="#" className="flex items-center gap-4 bg-white hover:bg-honeydew transition-all transform hover:scale-[1.02] p-4 rounded-2xl shadow-lg border-2 border-transparent hover:border-powder group">
                  <div className="w-14 h-14 bg-[#EE4D2D] rounded-xl flex items-center justify-center shadow-inner">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                  </div>
                  <div>
                    <h4 className="text-navy font-extrabold text-xl">Shopee</h4>
                    <p className="text-sm text-navy/70 font-medium mt-0.5">Official Store VCO KKN 40</p>
                  </div>
                </a>
                
                {/* Tokopedia Button */}
                <a href="#" className="flex items-center gap-4 bg-white hover:bg-honeydew transition-all transform hover:scale-[1.02] p-4 rounded-2xl shadow-lg border-2 border-transparent hover:border-powder group">
                  <div className="w-14 h-14 bg-[#41B549] rounded-xl flex items-center justify-center shadow-inner">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 7h-3a2 2 0 0 1-2-2V2"/><path d="M9 18a2 2 0 0 1-2-2 2 2 0 0 1 2-2h6a2 2 0 0 1 2 2 2 2 0 0 1-2 2H9z"/><path d="M10 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-5-5z"/></svg>
                  </div>
                  <div>
                    <h4 className="text-navy font-extrabold text-xl">Tokopedia</h4>
                    <p className="text-sm text-navy/70 font-medium mt-0.5">VCO Murni Kuningan</p>
                  </div>
                </a>
                
                {/* Tiktok Shop Button */}
                <a href="#" className="flex items-center gap-4 bg-white hover:bg-honeydew transition-all transform hover:scale-[1.02] p-4 rounded-2xl shadow-lg border-2 border-transparent hover:border-powder group">
                  <div className="w-14 h-14 bg-[#000000] rounded-xl flex items-center justify-center shadow-inner">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="4"/><path d="M10 15v-6l6 3-6 3z"/></svg>
                  </div>
                  <div>
                    <h4 className="text-navy font-extrabold text-xl">TikTok Shop</h4>
                    <p className="text-sm text-navy/70 font-medium mt-0.5">@vcokkn40uniku</p>
                  </div>
                </a>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
