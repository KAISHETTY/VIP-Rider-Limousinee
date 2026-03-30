import { Facebook, Instagram, Twitter, Linkedin, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-white border-t border-gray-200 pt-24 pb-12 text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 lg:col-span-1">
            <a href="#" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 border-2 border-gold-500 flex items-center justify-center">
                <span className="font-serif text-xl font-bold text-gold-500">B</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold tracking-wider text-gray-900 uppercase leading-none">VIP Rider Limousine Service</span>
                <span className="text-[9px] tracking-[0.2em] text-gray-500 uppercase leading-none mt-1">Dallas, Texas</span>
              </div>
            </a>
            <p className="text-gray-600 font-light text-sm leading-relaxed mb-6">
              The epitome of luxury travel. Providing world-class chauffeur services, airport transfers, and comprehensive corporate transportation solutions globally.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gold-500 hover:border-gold-500 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gold-500 hover:border-gold-500 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gold-500 hover:border-gold-500 transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gold-500 hover:border-gold-500 transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gray-900 font-serif text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-gray-600 hover:text-gold-500 transition-colors text-sm uppercase tracking-wider">Home</a></li>
              <li><a href="#services" className="text-gray-600 hover:text-gold-500 transition-colors text-sm uppercase tracking-wider">Services</a></li>
              <li><a href="#fleet" className="text-gray-600 hover:text-gold-500 transition-colors text-sm uppercase tracking-wider">Fleet & Pricing</a></li>
              <li><a href="#book" className="text-gray-600 hover:text-gold-500 transition-colors text-sm uppercase tracking-wider">Get Quote</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gray-900 font-serif text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-600">
                <MapPin size={18} className="text-gold-500 shrink-0 mt-1" />
                <span className="text-sm font-light leading-relaxed">Dallas, TX</span>
              </li>
              <li className="flex items-center gap-3 text-gray-600">
                <Phone size={18} className="text-gold-500 shrink-0" />
                <a href="tel:16822600951" className="text-sm font-light hover:text-gold-500 transition-colors">(682) 260-0951</a>
              </li>
              <li className="flex items-center gap-3 text-gray-600">
                <Mail size={18} className="text-gold-500 shrink-0" />
                <a href="mailto:info@vipriderlimousine.com" className="text-sm font-light hover:text-gold-500 transition-colors">info@vipriderlimousine.com</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-gray-900 font-serif text-lg mb-6">Newsletter</h4>
            <p className="text-gray-600 font-light text-sm mb-4">Subscribe to receive exclusive offers and updates.</p>
            <form className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Your Email Address"
                className="bg-gray-50 border border-gray-200 text-gray-900 px-4 py-3 text-sm focus:outline-none focus:border-gold-500 transition-colors placeholder:text-gray-400"
              />
              <button
                type="button"
                className="bg-gold-500 hover:bg-gold-600 text-white font-medium uppercase tracking-wider py-3 text-sm transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs uppercase tracking-wider text-center md:text-left">
            &copy; {new Date().getFullYear()} VIP Rider Limousine Service. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-gold-500 text-xs uppercase tracking-wider transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-gold-500 text-xs uppercase tracking-wider transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
