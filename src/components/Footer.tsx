import { Facebook, Instagram, Twitter, Youtube, Award, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy text-gray-300 border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-6">
            <span className="text-2xl font-serif font-bold text-gold-400">
               Al-Mukhtar Tours
            </span>
            <p className="text-sm leading-relaxed text-gray-400">
              Your trusted partner for a spiritually enriching and seamless Umrah and Hajj experience. Certified by the Ministry of Hajj & Umrah.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold-500 hover:text-white transition-colors duration-300 text-gray-400">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold-500 hover:text-white transition-colors duration-300 text-gray-400">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold-500 hover:text-white transition-colors duration-300 text-gray-400">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold-500 hover:text-white transition-colors duration-300 text-gray-400">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest border-b border-white/10 pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-4 text-xs tracking-widest uppercase">
              <li><a href="#home" className="hover:text-gold-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gold-400 transition-colors">About Us</a></li>
              <li><a href="#packages" className="hover:text-gold-400 transition-colors">Umrah Packages</a></li>
              <li><a href="#packages" className="hover:text-gold-400 transition-colors">Hajj Packages</a></li>
              <li><a href="#gallery" className="hover:text-gold-400 transition-colors">Gallery</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest border-b border-white/10 pb-2 inline-block">Support</h4>
            <ul className="space-y-4 text-xs tracking-widest uppercase">
              <li><a href="#" className="hover:text-gold-400 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest border-b border-white/10 pb-2 inline-block">Certifications</h4>
            <div className="flex gap-4 items-center">
               <div className="flex flex-col items-center gap-2">
                 <div className="w-12 h-12 rounded-sm bg-gray-800 flex items-center justify-center border border-gray-700">
                   <ShieldCheck className="w-6 h-6 text-gold-400"/>
                 </div>
                 <span className="text-[10px] uppercase text-center w-full block tracking-widest text-gray-400">Ministry<br/>Approved</span>
               </div>
               <div className="flex flex-col items-center gap-2">
                 <div className="w-12 h-12 rounded-sm bg-gray-800 flex items-center justify-center border border-gray-700">
                   <Award className="w-6 h-6 text-gold-400"/>
                 </div>
                 <span className="text-[10px] uppercase text-center w-full block tracking-widest text-gray-400">IATA<br/>Certified</span>
               </div>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Al-Mukhtar Tours. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-gray-500">
             <span>Designed for Pilgrims</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
