import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';

const locations = [
  {
    city: "Makkah",
    desc: "The holiest city in Islam, birthplace of Prophet Muhammad (PBUH).",
    sites: ["Masjid al-Haram", "Kaaba", "Jabal Al Noor", "Mina", "Muzdalifah", "Arafat"]
  },
  {
    city: "Madinah",
    desc: "The radiant city, home to the second holiest mosque in Islam.",
    sites: ["Masjid Nabawi", "Quba Mosque", "Qiblatain Mosque", "Uhud Mountain", "Jannat al-Baqi"]
  }
];

export default function InteractiveMap() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-[10px] font-bold tracking-widest uppercase text-gold-500 mb-4 border-b border-gold-400 pb-1 inline-block">Ziyarat</h2>
          <h3 className="text-3xl md:text-5xl font-serif text-emerald-900 mb-6">
            Explore Sacred Locations
          </h3>
          <p className="text-gray-600 text-sm mb-6">
            Discover the profound history and significance of the holy sites you will visit during your journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
          {locations.map((loc, idx) => (
            <motion.div 
               key={idx}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6, delay: idx * 0.2 }}
               className="bg-ivory rounded-lg p-8 border border-gray-100 shadow-sm relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <MapPin className="w-48 h-48 sm:w-64 sm:h-64 text-navy" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <MapPin className="w-8 h-8 text-emerald-800" />
                  <h4 className="text-3xl font-serif text-emerald-900">{loc.city}</h4>
                </div>
                <p className="text-gray-600 text-sm mb-8">{loc.desc}</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {loc.sites.map((site, s_idx) => (
                    <div key={s_idx} className="flex items-center gap-3 bg-white p-3 rounded-sm shadow-sm border border-gray-100 hover:border-gold-300 transition-colors cursor-pointer group">
                      <div className="w-2 h-2 rounded-full bg-gold-400 group-hover:scale-150 transition-transform flex-shrink-0" />
                      <span className="font-bold uppercase tracking-widest text-ink text-[10px]">{site}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Background stylistic elements */}
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-900/5 rounded-full blur-3xl" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-gold-400/10 rounded-full blur-3xl" />
    </section>
  );
}
