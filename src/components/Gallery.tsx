import { motion } from 'motion/react';

const images = [
  "https://i.pinimg.com/736x/28/43/23/28432334b5bf415ebd5e64aebc892a41.jpg", // Portrait
  "https://i.pinimg.com/1200x/74/9a/c4/749ac4197907f303468704333d878f82.jpg", // Landscape Wide
  "https://i.pinimg.com/736x/74/dc/8d/74dc8d260fb5282d68d6076fd0ae04dc.jpg", // Portrait
  "https://i.pinimg.com/1200x/7b/6e/14/7b6e148152de49bf720d92d07d918072.jpg", // Standard
  "https://i.pinimg.com/1200x/df/5d/17/df5d171154641dfcf4b4d753707ef723.jpg", // Standard
  "https://i.pinimg.com/736x/2e/c4/f0/2ec4f0b2ecff088135959a5641ab713e.jpg", // Portrait
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-[10px] font-bold tracking-widest uppercase text-gold-500 mb-4 border-b border-gold-400 pb-1 inline-block">Gallery</h2>
          <h3 className="text-3xl md:text-5xl font-serif text-emerald-900 mb-6">
            Moments From Sacred Journeys
          </h3>
          <p className="text-gray-600 text-sm">
            Glimpses of the spiritual beauty and majestic architecture from the two Holy Mosques.
          </p>
        </div>

        {/* Masonry Layout Approximation using CSS columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {images.map((src, idx) => (
            <motion.div
               key={idx}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: idx * 0.1 }}
               className="break-inside-avoid relative group rounded-sm overflow-hidden cursor-pointer"
            >
              <img 
                src={src} 
                alt={`Pilgrimage Gallery ${idx + 1}`} 
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                 <span className="text-white text-[10px] uppercase font-bold tracking-widest border border-white/50 rounded-sm px-6 py-2 backdrop-blur-sm">View</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
