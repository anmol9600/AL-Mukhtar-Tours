import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackageId: string | null;
}

export default function QuoteModal({ isOpen, onClose, selectedPackageId }: QuoteModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           onClick={onClose}
           className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
        />
        
        <motion.div
           initial={{ opacity: 0, scale: 0.95, y: 20 }}
           animate={{ opacity: 1, scale: 1, y: 0 }}
           exit={{ opacity: 0, scale: 0.95, y: 20 }}
           className="relative w-full max-w-2xl bg-white rounded-none shadow-xl border border-gray-200 overflow-hidden z-10 max-h-[90vh] flex flex-col"
        >
          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <div>
              <h3 className="text-xl font-serif text-emerald-900">Request Consultation</h3>
              <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest">Fill out the form below</p>
            </div>
            <button 
              onClick={onClose}
              className="w-10 h-10 rounded-none bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-navy hover:bg-gray-50 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 overflow-y-auto">
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-600 block">Full Name</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-sm border border-gray-200 focus:ring-1 focus:ring-emerald-900 focus:border-emerald-900 outline-none transition-all text-sm" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-600 block">Email Address</label>
                  <input required type="email" className="w-full px-4 py-3 rounded-sm border border-gray-200 focus:ring-1 focus:ring-emerald-900 focus:border-emerald-900 outline-none transition-all text-sm" placeholder="john@example.com" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-600 block">WhatsApp Number</label>
                  <input required type="tel" className="w-full px-4 py-3 rounded-sm border border-gray-200 focus:ring-1 focus:ring-emerald-900 focus:border-emerald-900 outline-none transition-all text-sm" placeholder="+1 234 567 8900" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-600 block">City, Country</label>
                  <input type="text" className="w-full px-4 py-3 rounded-sm border border-gray-200 focus:ring-1 focus:ring-emerald-900 focus:border-emerald-900 outline-none transition-all text-sm" placeholder="London, UK" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-600 block">Package</label>
                  <select defaultValue={selectedPackageId || ""} className="w-full px-4 py-3 rounded-sm border border-gray-200 focus:ring-1 focus:ring-emerald-900 focus:border-emerald-900 outline-none transition-all appearance-none bg-white text-sm">
                    <option value="" disabled>Select Package</option>
                    <option value="economy">Economy Umrah</option>
                    <option value="deluxe">Deluxe Umrah</option>
                    <option value="vip">Luxury VIP Umrah</option>
                    <option value="hajj">Hajj Premium</option>
                    <option value="custom">Custom Package</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-600 block">Pilgrims</label>
                    <input type="number" min="1" className="w-full px-4 py-3 rounded-sm border border-gray-200 focus:ring-1 focus:ring-emerald-900 focus:border-emerald-900 outline-none transition-all text-sm" placeholder="2" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-600 block">Month</label>
                    <input type="month" className="w-full px-4 py-3 rounded-sm border border-gray-200 focus:ring-1 focus:ring-emerald-900 focus:border-emerald-900 outline-none transition-all text-sm" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-600 block">Additional Message (Optional)</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-sm border border-gray-200 focus:ring-1 focus:ring-emerald-900 focus:border-emerald-900 outline-none transition-all resize-none text-sm" placeholder="Any specific requirements..."></textarea>
              </div>

              <div className="pt-2">
                <button type="submit" className="w-full bg-emerald-900 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-widest py-4 rounded-sm transition-all focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:ring-offset-2 hover:-translate-y-0.5">
                  Submit Consultation Request
                </button>
                <p className="text-[10px] uppercase tracking-widest text-center text-gray-400 mt-4">
                  By submitting this form, you agree to our privacy policy.
                </p>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
