import { motion } from 'motion/react';
import { Plane, Clock, Map, Compass, UserCheck, Building2, CalendarCheck, Briefcase, Car, Users, Truck, Accessibility, ListChecks, Image as ImageIcon } from 'lucide-react';

const standardServices = [
  { icon: Plane, title: "Airport Transfers", desc: "Reliable round-trip transfers with meet & greet." },
  { icon: Clock, title: "Hourly Hire", desc: "Flexible point-to-point service at your command." },
  { icon: Users, title: "Shuttle", desc: "Group transportation for events and outings." },
  { icon: Compass, title: "Tours", desc: "Customized sightseeing in absolute luxury." },
  { icon: UserCheck, title: "Chauffeur Service", desc: "Professional, discreet, and highly trained drivers." },
  { icon: Map, title: "City-to-City Rides", desc: "Comfortable long-distance travel alternatives." },
  { icon: Car, title: "Limo Service", desc: "Classic stretch limousines for special occasions." },
];

const businessServices = [
  { icon: Building2, title: "Destination Management", desc: "Comprehensive logistics for large-scale corporate travel." },
  { icon: Briefcase, title: "Corporate Transportation", desc: "Dedicated accounts for seamless executive mobility." },
  { icon: CalendarCheck, title: "Meetings & Events", desc: "Coordinated fleet management for conferences." },
  { icon: Truck, title: "Production & Logistics", desc: "Specialized transport for film crews and equipment." },
];

const whatWeOffer = [
  { icon: Map, title: "Tailored Event Logistics", desc: "Traffic & staging coordination, venue routing, interval planning" },
  { icon: Users, title: "Shuttle & Charter Services", desc: "Passenger vans, shuttle buses, and party buses for groups large or small" },
  { icon: Accessibility, title: "ADA & VIP Transfers", desc: "Specialized accommodations for accessible and executive travel" },
  { icon: ListChecks, title: "Manifest Coordination", desc: "Grouping passengers by terminal, location, or manifest" },
  { icon: ImageIcon, title: "Branded Vehicle Wraps", desc: "Custom branding options for corporate events and promotions" },
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold-600 font-sans tracking-[0.3em] uppercase text-xs mb-6 block font-semibold"
          >
            Our Expertise
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-gray-900 max-w-4xl mx-auto mb-8 leading-tight"
          >
            Tailored <span className="italic font-light text-gray-500">Logistics</span> & Group Transportation
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-gray-600 max-w-2xl mx-auto text-lg font-light leading-relaxed"
          >
            VIP Rider Limousine Service is the trusted provider of premium ground transportation in Dallas, Texas and surrounding areas. We offer scalable solutions built on decades of experience.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Standard Services */}
          <motion.div 
            whileHover={{ scale: 1.02, rotateY: 2, rotateX: 2, z: 20 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="bg-white p-8 md:p-12 rounded-xl border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-gold-500/10 transition-shadow duration-500"
            style={{ transformPerspective: 1000 }}
          >
            <h3 className="text-2xl font-serif text-gray-900 mb-10">Private Travel</h3>
            <div className="flex flex-col gap-8">
              {standardServices.map((service, idx) => (
                <div key={idx} className="flex gap-6 group">
                  <service.icon size={24} strokeWidth={1.5} className="text-gold-500 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-sans text-sm uppercase tracking-wider text-gray-900 mb-2 font-medium">{service.title}</h4>
                    <p className="text-sm text-gray-600 font-light leading-relaxed">{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Business Services */}
          <motion.div 
            whileHover={{ scale: 1.02, rotateY: 2, rotateX: 2, z: 20 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="bg-white p-8 md:p-12 rounded-xl border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-gold-500/10 transition-shadow duration-500"
            style={{ transformPerspective: 1000 }}
          >
            <h3 className="text-2xl font-serif text-gray-900 mb-10">Corporate</h3>
            <div className="flex flex-col gap-8">
              {businessServices.map((service, idx) => (
                <div key={idx} className="flex gap-6 group">
                  <service.icon size={24} strokeWidth={1.5} className="text-gold-500 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-sans text-sm uppercase tracking-wider text-gray-900 mb-2 font-medium">{service.title}</h4>
                    <p className="text-sm text-gray-600 font-light leading-relaxed">{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* What We Offer */}
          <motion.div 
            whileHover={{ scale: 1.02, rotateY: 2, rotateX: 2, z: 20 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="bg-white p-8 md:p-12 rounded-xl border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-gold-500/10 transition-shadow duration-500"
            style={{ transformPerspective: 1000 }}
          >
            <h3 className="text-2xl font-serif text-gray-900 mb-10">Event Logistics</h3>
            <div className="flex flex-col gap-8">
              {whatWeOffer.map((service, idx) => (
                <div key={idx} className="flex gap-6 group">
                  <service.icon size={24} strokeWidth={1.5} className="text-gold-500 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-sans text-sm uppercase tracking-wider text-gray-900 mb-2 font-medium">{service.title}</h4>
                    <p className="text-sm text-gray-600 font-light leading-relaxed">{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
