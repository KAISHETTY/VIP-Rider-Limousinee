import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CalendarCheck, Phone } from 'lucide-react';

export default function BookingPopup() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show popup after 10 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          className="fixed bottom-24 left-6 z-50 max-w-sm bg-white rounded-lg shadow-2xl border border-gray-200 overflow-hidden"
        >
          <div className="bg-gold-500 px-4 py-3 flex justify-between items-center">
            <div className="flex items-center gap-2 text-white">
              <CalendarCheck size={18} className="text-gold-500" />
              <span className="font-serif font-medium">Ready to ride?</span>
            </div>
            <button
              onClick={() => setIsVisible(false)}
              className="text-white/80 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>
          <div className="p-5">
            <p className="text-gray-600 text-sm mb-4">
              Experience the ultimate luxury transportation. Book your premium chauffeur service today and travel in style.
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="tel:16822600951"
                onClick={() => setIsVisible(false)}
                className="block w-full text-center bg-gold-500 hover:bg-gold-600 text-white font-medium uppercase tracking-wider py-2 rounded transition-colors flex items-center justify-center gap-2"
              >
                <Phone size={16} /> Call Now
              </a>
              <a
                href="#book"
                onClick={() => setIsVisible(false)}
                className="block w-full text-center border border-gold-500 text-gold-600 hover:bg-gold-50 font-medium uppercase tracking-wider py-2 rounded transition-colors"
              >
                Get Quote
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
