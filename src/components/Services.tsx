import { motion } from 'motion/react';
import { Plane, Building, Bus, Map, Users, Briefcase, FileBadge, Hotel } from 'lucide-react';

const services = [
  { icon: FileBadge, title: "Visa Processing", desc: "Fast & reliable Umrah/Hajj visa services." },
  { icon: Plane, title: "Flight Booking", desc: "Best routes with top-tier airlines." },
  { icon: Hotel, title: "Hotel Reservations", desc: "3 to 5-star hotels near Haramain." },
  { icon: Bus, title: "Transportation", desc: "Comfortable air-conditioned private/group transfers." },
  { icon: Map, title: "Ziyarat Tours", desc: "Guided tours to historical Islamic sites." },
  { icon: Users, title: "Group Travel", desc: "Special arrangements for families and groups." },
  { icon: Briefcase, title: "Corporate Tours", desc: "Customized religious travel for businesses." },
  { icon: Building, title: "Meet & Assist", desc: "Dedicated personnel at airports and hotels." },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-[10px] font-bold tracking-widest uppercase text-gold-500 mb-4 border-b border-gold-500 pb-1 inline-block">Our Expertise</h2>
          <h3 className="text-3xl md:text-4xl font-serif mb-6 text-white">
            Complete Pilgrimage Travel Services
          </h3>
          <div className="w-16 h-0.5 bg-emerald-800 mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, index) => (
            <motion.div
               key={index}
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.4, delay: index * 0.05 }}
               className="p-6 rounded-sm bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group cursor-default"
            >
              <service.icon className="w-8 h-8 text-gold-400 mb-4 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
              <h4 className="text-sm font-bold uppercase tracking-widest text-white mb-2">{service.title}</h4>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
