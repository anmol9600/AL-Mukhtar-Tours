import { motion } from 'motion/react';
import { Award, ShieldCheck, Clock } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Images Grid */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4 relative"
          >
            <div className="space-y-4 pt-12">
              <img 
                src="https://i.pinimg.com/1200x/c4/01/55/c40155037e70ec9100c048cf3fbf2180.jpg" 
                alt="Pilgrims at Kaaba" 
                className="w-full h-64 object-cover rounded-2xl shadow-lg"
              />
              <img 
                src="https://i.pinimg.com/736x/26/c3/e1/26c3e1adb708c5e5cc7ecb636307aa40.jpg" 
                alt="Masjid Nabawi interior" 
                className="w-full h-48 object-cover rounded-2xl shadow-lg"
              />
            </div>
            <div className="space-y-4">
              <img 
                src="https://i.pinimg.com/1200x/9b/a6/7c/9ba67c6408de0840b95f80aa2135d3de.jpg" 
                alt="Beautiful Islamic Architecture" 
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
               <div className="bg-emerald-900 rounded-2xl p-6 shadow-lg text-center flex flex-col justify-center h-[calc(100%-20rem-1rem)] min-h-[160px]">
                  <span className="text-4xl font-serif text-gold-400 mb-2">10+</span>
                  <span className="text-white font-medium text-sm">Years of Serving Pilgrims</span>
               </div>
            </div>
            
            {/* Decorative element */}
            <div className="absolute -z-10 -top-8 -left-8 w-48 h-48 bg-gold-400/10 rounded-full blur-3xl"></div>
          </motion.div>

          {/* Content */}
          <motion.div
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
          >
            <h2 className="text-[10px] font-bold tracking-widest uppercase text-gold-500 mb-4 border-b border-gold-400 pb-1 inline-block">About Us</h2>
            <h3 className="text-3xl md:text-5xl font-serif text-emerald-900 mb-6 leading-tight">
              Serving Pilgrims with <br/>Trust & Excellence
            </h3>
            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
              At Al-Mukhtar Tours, we consider it a profound honor to facilitate the sacred journeys of Umrah and Hajj. Founded on the principles of trust, dedication, and spiritual excellence, our mission is to ensure every pilgrim experiences a journey of a lifetime with absolute peace of mind.
            </p>
            <p className="text-gray-600 text-sm mb-8 leading-relaxed">
              We handle every worldly detail—from expedited visa processing and premium flights to luxury accommodations at the doorstep of the Haramain—so you can focus entirely on your spiritual connection.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-emerald-50 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-5 h-5 text-emerald-800" />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-xs text-navy mb-1 mt-1">Ministry Approved</h4>
                  <p className="text-[10px] uppercase tracking-widest text-gray-500">Certified by the Ministry</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-emerald-50 flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-emerald-800" />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-xs text-navy mb-1 mt-1">Premium Service</h4>
                  <p className="text-[10px] uppercase tracking-widest text-gray-500">Award-winning hospitality</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-ivory rounded-lg border border-gray-100">
               <img src="https://ui-avatars.com/api/?name=CEO&background=0A192F&color=fff" alt="Founder" className="w-16 h-16 rounded-full" />
               <div>
                 <p className="italic text-gray-700 font-serif mb-2">"Our greatest achievement is the smile and spiritual satisfaction of every pilgrim we serve."</p>
                 <p className="font-bold text-navy text-sm">— Founder & CEO</p>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
