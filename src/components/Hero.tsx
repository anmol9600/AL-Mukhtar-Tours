import { motion } from 'motion/react';
import { ArrowRight, PlaneTakeoff, Hotel, ShieldCheck, HeartHandshake } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex text-white overflow-hidden pt-20 lg:pt-0">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://i.pinimg.com/736x/42/53/6e/42536efd2d04ecb6a49c2a7b9eecb73d.jpg"
          alt="Kaaba during Umrah"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-emerald-900/70 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center h-full min-h-[90vh]">
        <div className="max-w-3xl space-y-8 mt-12 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-gold-400 font-semibold tracking-widest uppercase text-sm mb-4 block">Bismillah al-Rahman al-Rahim</span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white leading-tight mb-4">
              Your Sacred Journey <br/>
              Begins Here
            </h1>
            <p className="text-sm md:text-base text-gray-200 leading-relaxed max-w-2xl">
              Experience a seamless Umrah and Hajj pilgrimage with complete travel solutions including visa processing, flights, luxury accommodations, guided tours, and dedicated support.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <a href="#packages" className="bg-gold-500 hover:bg-gold-600 text-white font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-sm transition-all text-center flex justify-center items-center gap-2 group">
              Explore Packages
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="bg-transparent border border-white hover:bg-white hover:text-emerald-900 text-white font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-sm transition-all text-center">
              Book Consultation
            </a>
          </motion.div>

          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 1, delay: 0.5 }}
             className="hidden md:flex gap-6 pt-12 items-center text-sm font-medium text-gray-200"
          >
            <span className="flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-gold-400"/> Approved Visa Assistance</span>
            <span className="w-1.5 h-1.5 rounded-full bg-gold-500/50" />
            <span className="flex items-center gap-2"><PlaneTakeoff className="w-5 h-5 text-gold-400"/> Flight Reservations</span>
            <span className="w-1.5 h-1.5 rounded-full bg-gold-500/50" />
            <span className="flex items-center gap-2"><Hotel className="w-5 h-5 text-gold-400"/> Premium Hotels</span>
            <span className="w-1.5 h-1.5 rounded-full bg-gold-500/50" />
            <span className="flex items-center gap-2"><HeartHandshake className="w-5 h-5 text-gold-400"/> 24/7 Support</span>
          </motion.div>
        </div>
      </div>

      {/* Floating stats banner on desktop bottom */}
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="absolute bottom-0 left-0 w-full bg-emerald-900/80 backdrop-blur-lg border-t border-gold-500/20 hidden lg:block z-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-4 gap-8 divide-x divide-gold-500/20 text-center">
            <div>
              <div className="text-3xl font-serif font-bold text-gold-400 mb-1">15,000+</div>
              <div className="text-sm text-gray-300 font-medium tracking-wide uppercase">Pilgrims Served</div>
            </div>
            <div>
              <div className="text-3xl font-serif font-bold text-gold-400 mb-1">10+</div>
              <div className="text-sm text-gray-300 font-medium tracking-wide uppercase">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-serif font-bold text-gold-400 mb-1">98%</div>
              <div className="text-sm text-gray-300 font-medium tracking-wide uppercase">Satisfaction Rate</div>
            </div>
            <div>
              <div className="text-3xl font-serif font-bold text-gold-400 mb-1">24/7</div>
              <div className="text-sm text-gray-300 font-medium tracking-wide uppercase">Pilgrim Support</div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
