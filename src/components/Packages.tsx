import { motion } from 'motion/react';
import { Star, Check, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import QuoteModal from './QuoteModal';

const packages = [
  {
    id: 'economy',
    name: "Economy Umrah",
    image: "https://i.pinimg.com/1200x/24/7b/36/247b36c6b1475fe7405647c54c4a616d.jpg",
    stars: 3,
    price: "From $1,299",
    features: [
      "Visa Processing",
      "Round-trip Flights",
      "3-Star Hotel Accommodation",
      "Airport Transfers",
      "Guided Assistance"
    ],
    popular: false
  },
  {
    id: 'deluxe',
    name: "Deluxe Umrah",
    image: "https://i.pinimg.com/736x/92/1f/f9/921ff99d18598b360b2a5705d1f7b653.jpg",
    stars: 4,
    price: "From $1,899",
    features: [
      "Express Visa Services",
      "Premium Direct Flights",
      "4-Star Hotel (Near Haram)",
      "Guided Ziyarat Tours",
      "Dedicated 24/7 Support"
    ],
    popular: true
  },
  {
    id: 'vip',
    name: "Luxury VIP Umrah",
    image: "https://i.pinimg.com/736x/1e/f9/ed/1ef9ed0de60fb7ae04073b10f0b05951.jpg",
    stars: 5,
    price: "From $2,999",
    features: [
      "VIP Visa Processing",
      "Business Class Flights (Optional)",
      "5-Star Premium Hotels",
      "Private luxury Transfers",
      "Personal Guided Ziyarat"
    ],
    popular: false
  },
  {
    id: 'hajj',
    name: "Hajj Premium 2026",
    image: "https://i.pinimg.com/1200x/08/47/31/0847310bb2c5f810476817e0858a3867.jpg",
    stars: 5,
    price: "Contact for Pricing",
    features: [
      "Complete Hajj Arrangement",
      "Hajj Visa Services",
      "Mina & Arafat VIP Tents",
      "Luxury Accommodation",
      "Expert Scholar Guidance"
    ],
    popular: false
  }
];

export default function Packages() {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);

  return (
    <section id="packages" className="py-24 bg-ivory pattern-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-sm font-bold tracking-widest uppercase text-gold-500 mb-3">Our Packages</h2>
          <h3 className="text-3xl md:text-5xl font-serif font-bold text-navy mb-6">
            Curated For Your Spiritual Journey
          </h3>
          <p className="text-gray-600 text-lg">
            Choose from our carefully crafted packages designed to provide comfort, convenience, and a profoundly moving experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`bg-white rounded-lg overflow-hidden border relative flex flex-col ${
                pkg.popular ? 'border-2 border-emerald-900 group' : 'border-gray-100 group'
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-2 right-2 z-10 bg-gold-400 text-white text-[8px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-widest">
                  Popular
                </div>
              )}
              
              <div className="h-32 sm:h-40 relative overflow-hidden">
                <img 
                  src={pkg.image} 
                  alt={pkg.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="p-4 flex-grow flex flex-col bg-white z-10">
                <h4 className={`font-bold text-sm mb-1 ${pkg.popular ? 'text-emerald-900' : 'text-ink'}`}>{pkg.name}</h4>
                <div className="flex gap-1 mb-2">
                  {[...Array(pkg.stars)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <div className="text-sm font-bold text-navy mb-4">{pkg.price}</div>
                
                <ul className="space-y-1.5 mb-6 flex-grow">
                  {pkg.features.slice(0,3).map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-[10px] text-gray-500">
                      <span className="w-1 h-1 rounded-full bg-gold-400 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                  {pkg.features.length > 3 && (
                     <li className="flex items-center gap-2 text-[10px] text-gray-500">
                      <span className="w-1 h-1 rounded-full bg-gold-400 flex-shrink-0" />
                      <span>+ More</span>
                    </li>
                  )}
                </ul>

                <div className="space-y-2 mt-auto">
                   <button 
                      onClick={() => setSelectedPackage(pkg.id)}
                      className={`w-full py-2 text-[10px] uppercase font-bold tracking-tighter transition-colors ${pkg.popular ? 'bg-emerald-900 text-white hover:bg-emerald-800' : 'bg-gray-50 text-ink hover:bg-emerald-900 hover:text-white'}`}
                   >
                     Book Now
                   </button>
                   <button className="w-full text-center text-[10px] uppercase text-emerald-900 font-bold tracking-tighter transition-colors hover:text-gold-500">
                     View Details
                   </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Modal is rendered conditionally within the component */}
      <QuoteModal 
        isOpen={!!selectedPackage} 
        onClose={() => setSelectedPackage(null)} 
        selectedPackageId={selectedPackage} 
      />
    </section>
  );
}
