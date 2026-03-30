import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronRight, Star, Phone } from 'lucide-react';

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section id="home" className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden bg-black">
      
      {/* Background Image with Parallax */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 z-0"
      >
        {/* Strong dark overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/85 z-10" />
        {/* Relevant luxury limo image */}
        <img
          src="https://images.unsplash.com/photo-1571115764595-644a1f56a55c?q=80&w=2070&auto=format&fit=crop"
          alt="VIP Rider Limousine Service"
          className="w-full h-full object-cover scale-105"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Side accent lines */}
      <div className="absolute left-8 top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-gold-400/30 to-transparent z-10 hidden lg:block" />
      <div className="absolute right-8 top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-gold-400/30 to-transparent z-10 hidden lg:block" />

      {/* Foreground Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 w-full flex flex-col items-center text-center mt-24"
      >
        
        {/* 5-Star Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-3 mb-8 bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full border border-gold-400/40"
        >
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={13} className="text-gold-400 fill-gold-400" />
            ))}
          </div>
          <span className="text-white text-xs font-medium tracking-[0.15em] uppercase">5-Star Rated Luxury Service</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-[82px] font-serif text-white leading-[1.08] mb-6 max-w-5xl drop-shadow-2xl"
        >
          VIP Rider<br className="hidden sm:block" />
          <span className="italic font-light text-gold-400"> Limousine</span>
          <span className="text-white"> Service</span>
        </motion.h1>

        {/* Divider line */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="w-24 h-[1px] bg-gold-400 mb-7"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-white/85 text-lg md:text-xl max-w-2xl mb-12 font-light leading-relaxed drop-shadow-lg"
        >
          Premium chauffeur & limousine service. Arrive in style with uncompromising luxury, absolute discretion, and impeccable reliability — for every occasion.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-5"
        >
          <a
            href="#book"
            className="px-9 py-4 bg-gold-500 text-white font-sans text-sm uppercase tracking-[0.2em] hover:bg-gold-400 transition-all duration-300 flex items-center justify-center gap-2 shadow-xl hover:-translate-y-1"
          >
            Book Your Ride
            <ChevronRight size={16} />
          </a>
          <a
            href="tel:16822600951"
            className="px-9 py-4 bg-white/10 border border-white/50 text-white font-sans text-sm uppercase tracking-[0.2em] hover:bg-white/20 hover:border-white transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm hover:-translate-y-1"
          >
            <Phone size={15} />
            (682) 260-0951
          </a>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="flex flex-wrap justify-center gap-8 mt-14 text-white/60"
        >
          {['24/7 Available', 'Professional Chauffeurs', 'Flight Tracking', 'All Occasions'].map((item) => (
            <div key={item} className="flex items-center gap-2 text-xs uppercase tracking-widest">
              <div className="w-1 h-1 rounded-full bg-gold-400" />
              {item}
            </div>
          ))}
        </motion.div>
      </motion.div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-white/40 text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-10 bg-gradient-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}
