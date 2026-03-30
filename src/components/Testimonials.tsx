import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "James Anderson",
    role: "Corporate Executive",
    content: "Vip Rider has completely transformed my business travel. Their chauffeurs are always punctual, professional, and the vehicles are immaculate. Highly recommended for any executive.",
    rating: 5
  },
  {
    name: "Sarah Mitchell",
    role: "Event Planner",
    content: "I've used their services for multiple high-profile events. They handle everything flawlessly, from airport pickups for VIP guests to red carpet arrivals. A truly premium experience.",
    rating: 5
  },
  {
    name: "David Chen",
    role: "Frequent Traveler",
    content: "The private jet transfer service is exceptional. Seamless coordination from the tarmac to my final destination. It's the only service I trust when traveling internationally.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold-600 font-medium tracking-[0.2em] uppercase text-sm mb-4 block"
          >
            Client Experiences
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-serif text-gray-900"
          >
            Words of <span className="italic text-gold-600">Praise</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02, rotateY: 2, rotateX: 2, z: 20 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2, type: "spring", stiffness: 200 }}
              className="bg-white border border-gray-100 p-8 rounded-xl shadow-sm relative group hover:shadow-2xl hover:shadow-gold-500/10 hover:border-gold-500/30 transition-all duration-500"
              style={{ transformPerspective: 1000 }}
            >
              <Quote size={40} className="text-gray-100 absolute top-6 right-6 group-hover:text-gold-500/10 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-gold-500 text-gold-500" />
                ))}
              </div>
              
              <p className="text-gray-600 font-light leading-relaxed mb-8 relative z-10">
                "{testimonial.content}"
              </p>
              
              <div className="mt-auto border-t border-gray-100 pt-6">
                <h4 className="text-gray-900 font-serif text-lg">{testimonial.name}</h4>
                <span className="text-gold-600 text-xs uppercase tracking-wider font-medium">{testimonial.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
