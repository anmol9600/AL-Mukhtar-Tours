import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: "Ahmed Ali",
    country: "United Kingdom",
    package: "Deluxe Umrah",
    rating: 5,
    text: "Everything was perfectly organized from visa approval to hotel stay. Our Umrah experience was smooth and spiritually uplifting."
  },
  {
    name: "Fatima Zahra",
    country: "United States",
    package: "Luxury VIP Umrah",
    rating: 5,
    text: "The VIP service exceeded our expectations. The hotels were steps away from Haram, making it easy with my elderly parents."
  },
  {
    name: "Omar Hassan",
    country: "South Africa",
    package: "Economy Umrah",
    rating: 4,
    text: "Great value for money. The guides in Madinah were exceptionally knowledgeable during the Ziyarat tours."
  }
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pattern-bg opacity-30" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-[10px] font-bold tracking-widest uppercase text-emerald-800 mb-4 border-b border-emerald-800 pb-1 inline-block">Testimonials</h2>
          <h3 className="text-3xl md:text-5xl font-serif text-emerald-900 mb-6">
            What Our Pilgrims Say
          </h3>
          <div className="flex justify-center items-center gap-2 mb-2">
            <span className="text-4xl font-serif text-emerald-900">4.9</span>
            <div className="flex">
               {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />)}
            </div>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Based on 1,200+ verified reviews</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <motion.div
               key={idx}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6, delay: idx * 0.1 }}
               className="bg-ivory rounded-none p-8 border border-gray-200 shadow-sm relative hover:-translate-y-1 transition-transform"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-gold-400/20" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
                ))}
              </div>
              
              <p className="text-gray-700 italic mb-8 relative z-10 leading-relaxed text-sm font-serif">"{review.text}"</p>
              
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-sm bg-emerald-900 flex items-center justify-center text-gold-400 font-bold font-serif text-lg">
                   {review.name.charAt(0)}
                 </div>
                 <div>
                   <h4 className="font-bold text-sm uppercase tracking-widest text-ink mb-1">{review.name}</h4>
                   <p className="text-[10px] text-gray-500 uppercase tracking-widest">{review.country} • {review.package}</p>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Submit Review CTA */}
        <div className="mt-16 text-center">
           <button className="bg-transparent border border-emerald-900 text-emerald-900 hover:bg-emerald-900 hover:text-white font-bold text-[10px] uppercase tracking-widest px-8 py-3 rounded-sm transition-colors inline-block">
             Submit Your Review
           </button>
        </div>
      </div>
    </section>
  );
}
