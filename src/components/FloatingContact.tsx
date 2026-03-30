import { motion } from 'motion/react';
import { MessageCircle, MessageSquare, Phone } from 'lucide-react';

export default function FloatingContact() {
  return (
    <div className="fixed left-6 bottom-6 flex flex-col gap-4 z-50">
      <motion.a
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring" }}
        href="https://wa.me/16822600951"
        target="_blank"
        rel="noreferrer"
        className="w-12 h-12 bg-[#25D366] text-white rounded-full shadow-lg shadow-black/50 flex items-center justify-center hover:scale-110 transition-transform relative group"
      >
        <MessageCircle size={24} />
        <span className="absolute left-full ml-4 bg-white text-gray-900 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-gray-200 shadow-sm">
          WhatsApp Us
        </span>
      </motion.a>

      <motion.a
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.1, type: "spring" }}
        href="sms:16822600951"
        className="w-12 h-12 bg-[#007AFF] text-white rounded-full shadow-lg shadow-black/50 flex items-center justify-center hover:scale-110 transition-transform relative group"
      >
        <MessageSquare size={22} />
        <span className="absolute left-full ml-4 bg-white text-gray-900 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-gray-200 shadow-sm">
          Text Us
        </span>
      </motion.a>

      <motion.a
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: "spring" }}
        href="tel:16822600951"
        className="w-12 h-12 bg-white border border-gold-500 text-gold-500 rounded-full shadow-lg shadow-black/20 flex items-center justify-center hover:scale-110 hover:bg-gold-500 hover:text-white transition-all relative group"
      >
        <Phone size={20} />
        <span className="absolute left-full ml-4 bg-white text-gray-900 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-gray-200 shadow-sm">
          Call Us
        </span>
      </motion.a>
    </div>
  );
}
