import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: "How long does visa processing take?",
    a: "Standard Umrah e-visas are typically processed within 24-48 hours. However, we recommend submitting your documents at least a week prior to travel to account for any official delays."
  },
  {
    q: "What documents are required for Umrah?",
    a: "You need a passport valid for at least 6 months, a passport-sized digital photograph with a white background, and proof of vaccination (if applicable depending on current regulations)."
  },
  {
    q: "Are flights included in the packages?",
    a: "Yes, all our standard and premium packages include round-trip flights. We partner with major airlines like Saudia, Emirates, and Qatar Airways to ensure a comfortable journey."
  },
  {
    q: "Which hotels do you provide?",
    a: "We offer a range of curated hotels depending on your package. Economy features comfortable 3-star stays, while our VIP wrappers include 5-star properties located within steps of the Haram, such as the Fairmont or Hilton Suites."
  },
  {
    q: "Is transportation included during the pilgrimage?",
    a: "Yes, complete ground transportation is provided. This includes airport transfers and dedicated air-conditioned buses or private vehicles for Ziyarat (tours) in both Makkah and Madinah."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-ivory">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-[10px] font-bold tracking-widest uppercase text-emerald-800 mb-4 border-b border-emerald-800 pb-1 inline-block">FAQ</h2>
          <h3 className="text-3xl md:text-5xl font-serif text-emerald-900 mb-6">
            Frequently Asked Questions
          </h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`bg-white rounded-none border-b transition-all ${
                openIndex === index ? 'border-emerald-800 border-x-0 border-t-0' : 'border-gray-200 border-x-0 border-t-0'
              }`}
            >
              <button
                className="w-full py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-bold text-ink pr-4 text-sm">{faq.q}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-emerald-800 transition-transform duration-300 flex-shrink-0 ${openIndex === index ? 'rotate-180' : ''}`} 
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-5 pt-0 text-gray-500 leading-relaxed text-sm">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
