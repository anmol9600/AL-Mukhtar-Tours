import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactForm() {
  return (
    <section id="contact" className="py-24 bg-navy text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-400 via-gold-300 to-gold-400" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h2 className="text-[10px] uppercase font-bold tracking-widest text-gold-400 mb-4 border-b border-gold-400 pb-1 inline-block">Get In Touch</h2>
              <h3 className="text-3xl md:text-5xl font-serif text-white mb-6">Plan Your Sacred Journey</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Our team of dedicated experts is ready to assist you in planning a seamless and spiritually fulfilling pilgrimage. Contact us today for a free consultation.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-white/10 flex items-center justify-center flex-shrink-0 border border-white/5">
                  <Phone className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Phone / WhatsApp</h4>
                  <p className="text-sm font-bold tracking-widest">+44 (0) 20 1234 5678</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-white/10 flex items-center justify-center flex-shrink-0 border border-white/5">
                  <Mail className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Email Address</h4>
                  <p className="text-sm font-bold tracking-widest">booking@almukhtar.tours</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-white/10 flex items-center justify-center flex-shrink-0 border border-white/5">
                  <MapPin className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Office Location</h4>
                  <p className="text-sm font-bold tracking-widest leading-relaxed">123 Islamic Center Rd,<br/>London, UK E1 6XX</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-none p-8 sm:p-10 shadow-lg text-ink"
            >
              <h3 className="text-2xl font-serif mb-8 border-b border-gray-100 pb-4 text-emerald-900">Free Consultation Request</h3>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-600 block mb-2">Full Name</label>
                    <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-sm px-4 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-900 focus:border-emerald-900 transition-shadow text-sm" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-600 block mb-2">Email Address</label>
                    <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-sm px-4 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-900 focus:border-emerald-900 transition-shadow text-sm" placeholder="Your email" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-600 block mb-2">WhatsApp Number</label>
                    <input type="tel" className="w-full bg-gray-50 border border-gray-200 rounded-sm px-4 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-900 focus:border-emerald-900 transition-shadow text-sm" placeholder="With country code" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-600 block mb-2">Journey Type</label>
                    <select className="w-full bg-gray-50 border border-gray-200 rounded-sm px-4 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-900 focus:border-emerald-900 transition-shadow appearance-none text-sm">
                      <option>Umrah Package</option>
                      <option>Hajj Package</option>
                      <option>Visa Only</option>
                      <option>Custom Tour</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-600 block mb-2">Additional Details</label>
                  <textarea rows={4} className="w-full bg-gray-50 border border-gray-200 rounded-sm px-4 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-900 focus:border-emerald-900 transition-shadow resize-none text-sm" placeholder="Preferred travel dates, number of people, etc."></textarea>
                </div>

                <button type="button" className="w-full bg-emerald-900 hover:bg-emerald-800 text-white font-bold text-xs tracking-widest uppercase py-4 rounded-sm transition-colors text-center">
                  Request Consultation
                </button>
              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
