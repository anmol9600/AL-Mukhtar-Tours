import { motion } from 'motion/react';
import { FileText, Plane, Building2, HeartHandshake } from 'lucide-react';

const benefits = [
  {
    icon: FileText,
    title: "Hassle-Free Visa",
    description: "Complete documentation and express approval assistance for Umrah & Hajj visas."
  },
  {
    icon: Plane,
    title: "Best Flight Deals",
    description: "Competitive airfares from major international airlines with direct routing options."
  },
  {
    icon: Building2,
    title: "Premium Accommodation",
    description: "Luxury hotels near Haram in Makkah and Masjid Nabawi in Madinah."
  },
  {
    icon: HeartHandshake,
    title: "Dedicated Support",
    description: "Expert guidance before, during, and after your pilgrimage for complete peace of mind."
  }
];

export default function ValueProposition() {
  return (
    <section className="py-20 bg-ivory pattern-bg relative -mt-4 lg:mt-0 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif text-emerald-900 mb-4">
            Why Choose Us?
          </h2>
          <div className="w-16 h-0.5 bg-gold-400 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-lg p-6 hover:-translate-y-1 transition-transform border border-gray-100 group shadow-sm"
            >
              <div className="w-10 h-10 rounded-sm bg-emerald-50 text-emerald-800 flex items-center justify-center mb-4 group-hover:bg-emerald-900 group-hover:text-gold-400 transition-colors">
                <benefit.icon className="w-5 h-5" strokeWidth={2} />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-ink mb-2">{benefit.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
