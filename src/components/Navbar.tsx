import { useState, useEffect } from 'react';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBannerVisible, setIsBannerVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { 
      name: 'Services', 
      href: '#services',
      dropdown: [
        { name: 'Private Travel', href: '#services' },
        { name: 'Airport Transfers', href: '#services' },
        { name: 'Hourly Hire', href: '#services' },
        { name: 'Shuttle', href: '#services' },
        { name: 'Tours', href: '#services' },
        { name: 'Chauffeur Service', href: '#services' },
        { name: 'Limo Service', href: '#services' },
        { name: 'City-to-city rides', href: '#services' },
      ]
    },
    { 
      name: 'For Business', 
      href: '#business',
      dropdown: [
        { name: 'Corporate Transportation', href: '#business' },
        { name: 'Destination Management', href: '#business' },
        { name: 'Meetings & Events', href: '#business' },
        { name: 'Production & Logistics', href: '#business' },
      ]
    },
    { name: 'Fleet & Pricing', href: '#fleet' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="fixed top-0 left-0 w-full z-50">
      {/* Promotional Banner */}
      <AnimatePresence>
        {isBannerVisible && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-gold-500 text-white overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm font-medium tracking-wide">
              <div className="flex items-center gap-2 mb-2 sm:mb-0">
                <span className="uppercase tracking-widest font-bold">Special Offer:</span>
                <span className="text-white/90">Book now and get 20% off your first ride!</span>
              </div>
              <div className="flex items-center gap-4">
                <a href="tel:16822600951" className="flex items-center gap-2 hover:text-white/80 transition-colors font-semibold">
                  <Phone size={14} /> Call (682) 260-0951 to book
                </a>
                <button 
                  onClick={() => setIsBannerVisible(false)}
                  className="text-white/70 hover:text-white transition-colors ml-2"
                  aria-label="Close banner"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Navbar — always dark so text is always readable */}
      <nav
        className={`w-full transition-all duration-500 ${
          isScrolled 
            ? 'bg-gray-950/98 backdrop-blur-md py-3 shadow-2xl shadow-black/40 border-b border-white/5' 
            : 'bg-black/75 backdrop-blur-sm py-5 border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 border-2 border-gold-400 flex items-center justify-center transition-all duration-300 group-hover:bg-gold-400">
              <span className="font-serif text-xl font-bold text-gold-400 transition-colors duration-300 group-hover:text-black">V</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-base font-bold tracking-wider uppercase leading-none text-white">VIP Rider</span>
              <span className="text-[9px] tracking-[0.2em] uppercase leading-none mt-1 text-gold-400">Limousine Service</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-7">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                <a
                  href={link.href}
                  className="text-xs font-medium transition-colors uppercase tracking-wider flex items-center gap-1 py-4 text-white/85 hover:text-gold-400"
                >
                  {link.name}
                  {link.dropdown && <ChevronDown size={13} />}
                </a>
                {link.dropdown && (
                  <div className="absolute top-full left-0 w-56 bg-gray-950 border border-white/10 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-left scale-95 group-hover:scale-100">
                    <div className="py-2">
                      {link.dropdown.map((item) => (
                        <a
                          key={item.name}
                          href={item.href}
                          className="block px-4 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-gold-400 transition-colors"
                        >
                          {item.name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div className="flex items-center gap-4">
              <a
                href="tel:16822600951"
                className="flex items-center gap-2 text-sm font-medium transition-colors text-white/85 hover:text-gold-400"
              >
                <Phone size={16} className="text-gold-400" />
                <span className="hidden lg:inline">(682) 260-0951</span>
              </a>
              <a
                href="#book"
                className="px-6 py-2.5 bg-gold-500 text-white text-xs font-semibold uppercase tracking-wider transition-all duration-300 hover:bg-gold-400 hover:-translate-y-0.5 shadow-lg"
              >
                Book Now
              </a>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden transition-colors text-white hover:text-gold-400"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-full left-0 w-full bg-gray-950 border-t border-white/10 shadow-2xl md:hidden flex flex-col overflow-hidden"
            >
              <div className="py-6 px-4 flex flex-col space-y-5">
                {navLinks.map((link) => (
                  <div key={link.name} className="flex flex-col">
                    <a
                      href={link.href}
                      onClick={() => !link.dropdown && setIsMobileMenuOpen(false)}
                      className="text-base font-serif text-white hover:text-gold-400 transition-colors uppercase tracking-wider text-center py-2"
                    >
                      {link.name}
                    </a>
                    {link.dropdown && (
                      <div className="flex flex-col space-y-2 mt-2 bg-white/5 py-3 rounded-sm">
                        {link.dropdown.map((item) => (
                          <a
                            key={item.name}
                            href={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-sm text-white/60 hover:text-gold-400 text-center transition-colors"
                          >
                            {item.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <a
                  href="#book"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-6 py-3 bg-gold-500 text-white text-center font-semibold uppercase tracking-wider hover:bg-gold-400 transition-colors"
                >
                  Book Now
                </a>
                <a
                  href="tel:16822600951"
                  className="px-6 py-3 border border-gold-500 text-gold-400 text-center font-medium uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-gold-500/10 transition-colors"
                >
                  <Phone size={18} /> (682) 260-0951
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </div>
  );
}
