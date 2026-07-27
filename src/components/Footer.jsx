import React from 'react';
import { ShoppingBag } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-navy text-honeydew border-t border-steel/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-powder rounded flex items-center justify-center">
                <ShoppingBag className="text-navy w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight text-honeydew">
                VCO<span className="text-powder">Murni</span>
              </span>
            </div>
            <p className="text-honeydew/60 leading-relaxed mb-6">
              Produk unggulan hasil program Kuliah Kerja Nyata (KKN) 40 Universitas Kuningan, didedikasikan untuk kesehatan masyarakat dan pemberdayaan potensi desa.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-steel/20 flex items-center justify-center text-powder hover:bg-powder hover:text-navy transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-steel/20 flex items-center justify-center text-powder hover:bg-powder hover:text-navy transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-steel/20 flex items-center justify-center text-powder hover:bg-powder hover:text-navy transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold text-powder mb-6">Tautan Langsung</h4>
            <ul className="space-y-3">
              <li><a href="#beranda" className="text-honeydew/70 hover:text-powder transition-colors">Beranda</a></li>
              <li><a href="#tentang" className="text-honeydew/70 hover:text-powder transition-colors">Tentang Kami</a></li>
              <li><a href="#produk" className="text-honeydew/70 hover:text-powder transition-colors">Produk VCO</a></li>
              <li><a href="#lokasi" className="text-honeydew/70 hover:text-powder transition-colors">Lokasi Produksi</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold text-powder mb-6">Informasi Bantuan</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-honeydew/70 hover:text-powder transition-colors">Cara Pemesanan</a></li>
              <li><a href="#" className="text-honeydew/70 hover:text-powder transition-colors">Pengiriman</a></li>
              <li><a href="#" className="text-honeydew/70 hover:text-powder transition-colors">Kebijakan Privasi</a></li>
              <li><a href="#" className="text-honeydew/70 hover:text-powder transition-colors">Syarat & Ketentuan</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold text-powder mb-6">Berlangganan Newsletter</h4>
            <p className="text-honeydew/60 mb-4">Dapatkan informasi promo dan update produk terbaru dari kami.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email Anda" 
                className="w-full px-4 py-2 rounded-l bg-honeydew/10 border border-steel/30 text-honeydew focus:outline-none focus:border-powder"
              />
              <button className="bg-powder hover:bg-white text-navy font-bold px-4 py-2 rounded-r transition-colors">
                Kirim
              </button>
            </div>
          </div>
          
        </div>
        
        <div className="border-t border-steel/20 pt-8 mt-8 text-center text-honeydew/50 text-sm">
          <p>&copy; {new Date().getFullYear()} VCO Murni - KKN 40 Universitas Kuningan. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
