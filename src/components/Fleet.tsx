import { motion } from 'motion/react';
import { Users, Info } from 'lucide-react';

const fleet = [
  {
    price: "132",
    name: "BMW 5 Series Premium Sedan",
    title: "Premium Sedan Las Vegas Round Trip Special",
    desc: "Our Premium Sedan offers a smooth and stylish round-trip airport transfer for up to 3 passengers — perfect for business travelers or couples. Includes iPad meet & greet and a comfortable return transfer.",
    pax: "Up to 3 passengers",
    image: "https://images.unsplash.com/photo-1555353540-64fd1b19584a?q=80&w=2070&auto=format&fit=crop"
  },
  {
    price: "132",
    name: "Volvo S90 Luxury Sedan",
    title: "Luxury Sedan Las Vegas Round Trip Special",
    desc: "Our Luxury Sedan provides a premium round-trip airport transfer for up to 3 passengers — ideal for executives or couples. Includes iPad meet & greet, and return transfer.",
    pax: "Up to 3 passengers",
    image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?q=80&w=1974&auto=format&fit=crop"
  },
  {
    price: "150",
    name: "Cadillac Escalade",
    title: "Las Vegas SUV Round Trip Special",
    desc: "Spacious and discreet, our SUV offers round-trip airport transfer for up to 5-6 passengers. Includes iPad meet & greet, return ride, and option for a quick supply stop before hotel arrival.",
    pax: "Up to 5 passengers",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=2070&auto=format&fit=crop"
  },
  {
    price: "160",
    name: "6-Passenger Stretch Limousine",
    title: "Las Vegas Limo Round Trip Special",
    desc: "Our Las Vegas Limo offers a stylish round-trip transfer for up to 6 passengers — perfect for VIPs, couples, or small groups. Includes meet & greet with iPad sign, and return pickup.",
    pax: "Up to 6 passengers",
    image: "https://images.unsplash.com/photo-1519671282429-b44660ead0a7?q=80&w=2070&auto=format&fit=crop"
  },
  {
    price: "220",
    name: "6-Passenger Cadillac Stretched SUV Limo",
    title: "10 Passenger Stretch",
    desc: "Indulge in refined comfort with our round-trip SUV limo, perfect for groups of up to 10 passengers. This newest addition to our fleet delivers the ultimate Cadillac experience, featuring ambient interior lighting, a personalized iPad meet & greet at the airport, and a dedicated chauffeur ready for optional stops en route to your hotel.",
    pax: "Up to 10 passengers",
    image: "https://images.unsplash.com/photo-1562071707-72493d80a84a?q=80&w=2070&auto=format&fit=crop"
  },
  {
    price: "250",
    name: "10-Passenger Lincoln Navigator Limo",
    title: "Stretch Navigator Las Vegas Round Trip Special",
    desc: "Ride together in style. Our Stretch Navigator offers round-trip airport transfers for groups up to 10. Includes iPad meet & greet, and optional stop before hotel arrival. Luxury and convenience in one ride.",
    pax: "Up to 10 passengers",
    image: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=1974&auto=format&fit=crop"
  },
  {
    price: "300",
    name: "24-Passenger Charter Bus",
    title: "24 Passenger ADA Bus Las Vegas Round Trip Special",
    desc: "Accessible round-trip airport transfer for up to 24 guests, featuring ADA-compliant entry and seating. Ideal for inclusive group travel with comfort and ease.",
    pax: "Up to 24 passengers (including ADA-accessible capacity)",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop"
  },
  {
    price: "375",
    name: "31-Passenger Midsize Coach",
    title: "31-Passenger Midsize Coach Las Vegas Round Trip Special",
    desc: "Spacious and comfortable round-trip shuttle for up to 31 passengers — ideal for corporate events, group dinners, or airport transfers. Includes curbside pickup and uniformed driver.",
    pax: "Up to 31 passengers",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=2071&auto=format&fit=crop"
  }
];

export default function Fleet() {
  return (
    <section id="fleet" className="py-32 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-24 max-w-3xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold-600 font-sans tracking-[0.3em] uppercase text-xs mb-6 block font-semibold"
          >
            The Collection
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-gray-900 mb-8 leading-tight"
          >
            Our Premium <span className="italic font-light text-gray-500">Fleet</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-gray-600 text-lg font-light leading-relaxed"
          >
            Meticulously maintained vehicles offering the ultimate in comfort, safety, and style for your Las Vegas journey.
          </motion.p>
        </div>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20 mb-32">
          {fleet.map((vehicle, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02, rotateY: 2, rotateX: 2, z: 20 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1, type: "spring", stiffness: 200 }}
              className="group flex flex-col bg-white p-6 rounded-xl shadow-sm hover:shadow-2xl hover:shadow-gold-500/10 transition-shadow duration-500 border border-gray-100"
              style={{ transformPerspective: 1000 }}
            >
              <div className="relative aspect-[3/2] overflow-hidden mb-8 bg-gray-200">
                <motion.img
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-0 right-0 bg-white text-gray-900 px-6 py-3 font-sans text-sm tracking-widest border-b border-l border-gray-100 shadow-sm">
                  ${vehicle.price}
                </div>
              </div>
              
              <div className="flex flex-col flex-grow">
                <span className="text-xs uppercase tracking-[0.2em] text-gold-600 font-semibold mb-3 block">{vehicle.name}</span>
                <h3 className="text-2xl font-serif text-gray-900 mb-4">{vehicle.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-8 flex-grow font-light">
                  {vehicle.desc}
                </p>
                
                <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                  <div className="flex items-center gap-3 text-gray-600 text-sm font-medium">
                    <Users size={16} strokeWidth={2} />
                    {vehicle.pax}
                  </div>
                  <a href="#book" className="text-xs uppercase tracking-[0.2em] text-gray-900 font-semibold hover:text-gold-600 transition-colors">
                    Reserve
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Details Section */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="border border-gray-200 bg-white p-8 md:p-16 shadow-sm"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <div className="flex items-center gap-4 mb-8">
                <Info className="text-gold-500" size={24} strokeWidth={2} />
                <h3 className="text-2xl font-serif text-gray-900">Service Details</h3>
              </div>
              <p className="text-gray-600 font-light text-sm leading-relaxed mb-6">
                Las Vegas airport limo specials offer premium arrival and departure transfers. Our limo deals include VIP service and exclusive amenities.
              </p>
              <p className="text-gray-600 font-light text-sm leading-relaxed">
                Rates are all-inclusive of airport fees and fuel surcharge. Gratuity is at the passenger's discretion.
              </p>
            </div>
            
            <div>
              <h3 className="text-2xl font-serif text-gray-900 mb-8">Arrival & Departure</h3>
              <p className="text-gray-600 font-light text-sm leading-relaxed mb-6">
                Our private Las Vegas limo service includes a chauffeur greeting you inside the airport with an iPad displaying your name or company logo. For return or hourly point-to-point service, a driver will pick you up at your hotel's front drive.
              </p>
              <p className="text-gray-600 font-light text-sm leading-relaxed">
                If you cannot contact your chauffeur, please visit a Limousine Booth for assistance. Charges begin at your flight's arrival time.
              </p>
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-gray-200 text-center">
            <h3 className="text-2xl font-serif mb-6 text-gray-900">Group of 12 or Larger?</h3>
            <p className="text-gray-600 font-light text-sm leading-relaxed max-w-2xl mx-auto mb-10">
              Planning transportation for a group of 12 or more? Whether it's a corporate event, wedding party, or a night out on the town, our team will ensure a smooth, luxurious, and stress-free ride for everyone in your group.
            </p>
            <a href="tel:16822600951" className="inline-block px-8 py-4 border border-gray-300 text-gray-900 font-sans text-xs uppercase tracking-[0.2em] font-semibold hover:bg-gray-900 hover:text-white transition-colors duration-300">
              Contact Our Team
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
