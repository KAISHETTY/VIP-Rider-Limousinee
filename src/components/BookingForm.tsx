import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Calendar, Clock, Users, Briefcase, CreditCard, CheckCircle2, ChevronRight, ChevronLeft, Navigation, Car } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom Gold Marker
const goldIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/2.0.0/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// --- Mock Data ---
const VEHICLES = [
  { id: 'v1', name: 'SUV', pax: 6, bags: '8', price: 2020.43, img: 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=800&auto=format&fit=crop' },
  { id: 'v2', name: 'Limo Bus 20', pax: 20, bags: '0', price: 3187.50, img: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=800&auto=format&fit=crop' },
  { id: 'v3', name: '31 Passenger Bus', pax: 31, bags: '60', price: 2952.85, img: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=800&auto=format&fit=crop' },
  { id: 'v4', name: 'Limo 6 Passengers', pax: 6, bags: '--', price: 2076.00, img: 'https://images.unsplash.com/photo-1519671282429-b44660ead0a7?q=80&w=800&auto=format&fit=crop' },
  { id: 'v5', name: 'SUV Limo 10 Passengers', pax: 10, bags: '--', price: 2817.00, img: 'https://images.unsplash.com/photo-1562071707-72493d80a84a?q=80&w=800&auto=format&fit=crop' },
  { id: 'v6', name: 'SUV Limo 15 Passengers', pax: 15, bags: '--', price: 3187.50, img: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=80&w=800&auto=format&fit=crop' },
  { id: 'v7', name: 'Sprinter Van 14 Pax', pax: 14, bags: '--', price: 2446.50, img: 'https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?q=80&w=800&auto=format&fit=crop' },
  { id: 'v8', name: 'Executive Sprinter 13 Pax', pax: 13, bags: '--', price: 2446.50, img: 'https://images.unsplash.com/photo-1580345025539-7c2a71c3e387?q=80&w=800&auto=format&fit=crop' },
  { id: 'v9', name: 'Luxury Sprinter 8 Pax', pax: 8, bags: '--', price: 2446.50, img: 'https://images.unsplash.com/photo-1559416523-140ddc3d238c?q=80&w=800&auto=format&fit=crop' },
  { id: 'v10', name: 'Limo Sprinter 14 Pax', pax: 14, bags: '--', price: 2446.50, img: 'https://images.unsplash.com/photo-1517409088806-646702e5b7c7?q=80&w=800&auto=format&fit=crop' },
];

// --- Types ---
interface LocationResult {
  display_name: string;
  lat: string;
  lon: string;
}

// --- Subcomponents ---

function LocationAutocomplete({ label, value, onChange, onSelect, placeholder }: any) {
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState<LocationResult[]>([]);
  const [loading, setLoading] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchLocations = async (query: string) => {
    if (!query || query.length < 3) {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&viewbox=-115.3853,36.3859,-114.9205,35.9525&bounded=1`, {
        headers: {
          'Accept-Language': 'en-US,en;q=0.9'
        }
      });
      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error("Error fetching locations:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    onChange(val);
    setIsOpen(true);
    
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      fetchLocations(val);
    }, 500);
  };

  return (
    <div className="relative" ref={wrapperRef}>
      <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2 font-medium">*{label}</label>
      <div className="relative">
        <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-500" />
        <input
          type="text"
          value={value}
          onChange={handleInputChange}
          onFocus={() => {
            setIsOpen(true);
            if (value.length >= 3 && results.length === 0) fetchLocations(value);
          }}
          placeholder={placeholder}
          className="w-full glass-input pl-12 pr-4 py-4 text-sm rounded-sm focus:outline-none"
        />
        {loading && <div className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 border-2 border-gold-500 border-t-transparent rounded-full animate-spin"></div>}
      </div>
      <AnimatePresence>
        {isOpen && results.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-sm shadow-2xl max-h-60 overflow-y-auto"
          >
            {results.map((loc, i) => (
              <li
                key={i}
                onClick={() => { 
                  onChange(loc.display_name.split(',')[0]); 
                  onSelect(loc);
                  setIsOpen(false); 
                }}
                className="px-4 py-3 text-sm text-gray-600 hover:bg-gold-500 hover:text-white cursor-pointer transition-colors flex items-start gap-3"
              >
                <Navigation size={14} className="opacity-50 mt-1 shrink-0" />
                <span className="line-clamp-2">{loc.display_name}</span>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

function MapBounds({ pickup, dropoff }: { pickup: LocationResult | null, dropoff: LocationResult | null }) {
  const map = useMap();
  
  useEffect(() => {
    if (pickup && dropoff) {
      const bounds = L.latLngBounds(
        [parseFloat(pickup.lat), parseFloat(pickup.lon)],
        [parseFloat(dropoff.lat), parseFloat(dropoff.lon)]
      );
      map.fitBounds(bounds, { padding: [50, 50] });
    } else if (pickup) {
      map.setView([parseFloat(pickup.lat), parseFloat(pickup.lon)], 13);
    } else if (dropoff) {
      map.setView([parseFloat(dropoff.lat), parseFloat(dropoff.lon)], 13);
    }
  }, [pickup, dropoff, map]);
  
  return null;
}

// --- Main Component ---

export default function BookingForm() {
  const [step, setStep] = useState(1);
  const [pickupLoc, setPickupLoc] = useState<LocationResult | null>(null);
  const [dropoffLoc, setDropoffLoc] = useState<LocationResult | null>(null);
  const [formData, setFormData] = useState({
    date: '', time: '', pickup: '', dropoff: '',
    travellers: '1', kids: '0', bags: '0',
    vehicleId: '',
    firstName: '', lastName: '', phone: '', email: '',
    contactName: '', contactPhone: '', contactEmail: '', alias: '',
    paymentOption: 'Credit Card', instructions: ''
  });

  const updateForm = (key: string, value: any) => setFormData(prev => ({ ...prev, [key]: value }));
  const selectedVehicle = VEHICLES.find(v => v.id === formData.vehicleId);

  return (
    <section id="book" className="relative py-24 bg-gray-50 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">Get a <span className="italic text-gold-500">Quote</span></h2>
          <p className="text-gray-500 tracking-widest uppercase text-sm">Quick Receipt & Reservation</p>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-center mb-12 max-w-3xl mx-auto relative">
          {/* Animated Car on Stepper */}
          <motion.div
            className="absolute top-0 -mt-6 text-gold-500 hidden sm:block"
            initial={false}
            animate={{ 
              left: step === 1 ? '15%' : step === 2 ? '50%' : '85%',
              x: '-50%'
            }}
            transition={{ type: "spring", stiffness: 50, damping: 15 }}
          >
            <Car size={24} className="transform scale-x-[-1]" />
          </motion.div>

          {[
            { num: 1, label: 'Where & When' },
            { num: 2, label: 'Select Vehicle' },
            { num: 3, label: 'Payment & Confirm' }
          ].map((s, i) => (
            <div key={s.num} className="flex items-center">
              <div className={`flex flex-col items-center ${step >= s.num ? 'text-gold-500' : 'text-gray-600'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 mb-2 transition-colors duration-500 ${
                  step >= s.num ? 'border-gold-500 bg-gold-500/10' : 'border-gray-300 bg-white'
                }`}>
                  {step > s.num ? <CheckCircle2 size={20} /> : <span className="font-serif text-lg">{s.num}</span>}
                </div>
                <span className="text-xs uppercase tracking-wider font-medium hidden sm:block">{s.label}</span>
              </div>
              {i < 2 && (
                <div className={`w-16 sm:w-32 h-[1px] mx-4 sm:mx-6 -mt-6 transition-colors duration-500 ${
                  step > s.num ? 'bg-gold-500' : 'bg-gray-300'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Form Container */}
        <div className="glass-panel rounded-sm p-6 md:p-10 shadow-2xl relative overflow-hidden">
          
          {/* STEP 1: WHERE & WHEN */}
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12"
              >
                {/* Left: Form */}
                <div className="space-y-8">
                  <h3 className="text-2xl font-serif text-gray-900 border-b border-gray-200 pb-4">Where & When</h3>
                  
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2 font-medium">*Pickup Date</label>
                      <div className="relative">
                        <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-500" />
                        <input type="date" value={formData.date} onChange={e => updateForm('date', e.target.value)} className="w-full glass-input pl-12 pr-4 py-4 text-sm rounded-sm [color-scheme:light]" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2 font-medium">*Pickup Time</label>
                      <div className="relative">
                        <Clock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-500" />
                        <input type="time" value={formData.time} onChange={e => updateForm('time', e.target.value)} className="w-full glass-input pl-12 pr-4 py-4 text-sm rounded-sm [color-scheme:light]" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6 relative">
                    {/* Decorative Line connecting pins */}
                    <div className="absolute left-6 top-10 bottom-10 w-[1px] bg-gray-200 z-0 hidden sm:block"></div>
                    
                    <LocationAutocomplete 
                      label="Pickup" 
                      value={formData.pickup} 
                      onChange={(v: string) => updateForm('pickup', v)} 
                      onSelect={(loc: LocationResult) => setPickupLoc(loc)}
                      placeholder="Enter location" 
                    />
                    
                    <div className="flex justify-end">
                      <button className="text-xs text-gold-500 hover:text-gray-900 uppercase tracking-wider transition-colors">+ Add Stop</button>
                    </div>

                    <LocationAutocomplete 
                      label="Dropoff" 
                      value={formData.dropoff} 
                      onChange={(v: string) => updateForm('dropoff', v)} 
                      onSelect={(loc: LocationResult) => setDropoffLoc(loc)}
                      placeholder="Enter location" 
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">*Travellers</label>
                      <input type="number" min="1" value={formData.travellers} onChange={e => updateForm('travellers', e.target.value)} className="w-full glass-input px-4 py-3 text-center rounded-sm" />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Kids</label>
                      <input type="number" min="0" value={formData.kids} onChange={e => updateForm('kids', e.target.value)} className="w-full glass-input px-4 py-3 text-center rounded-sm" />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Bags</label>
                      <input type="number" min="0" value={formData.bags} onChange={e => updateForm('bags', e.target.value)} className="w-full glass-input px-4 py-3 text-center rounded-sm" />
                    </div>
                  </div>

                  <button 
                    onClick={() => setStep(2)}
                    disabled={!formData.pickup || !formData.dropoff || !formData.date || !formData.time}
                    className="w-full bg-gold-500 text-white py-4 uppercase tracking-widest font-medium hover:bg-gold-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-8"
                  >
                    Select Vehicle <ChevronRight size={18} />
                  </button>
                </div>

                {/* Right: Map Visualization */}
                <div className="hidden lg:block relative rounded-sm overflow-hidden border border-gray-200 bg-gray-100 min-h-[500px]">
                  {(pickupLoc || dropoffLoc) ? (
                    <MapContainer 
                      center={[36.1699, -115.1398]} // Default to Las Vegas, NV
                      zoom={11} 
                      scrollWheelZoom={false}
                      className="w-full h-full absolute inset-0 z-0"
                    >
                      <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                      />
                      {pickupLoc && (
                        <Marker position={[parseFloat(pickupLoc.lat), parseFloat(pickupLoc.lon)]} icon={goldIcon}>
                          <Popup className="text-xs">
                            <span className="font-bold text-gold-500 block mb-1">Pickup</span>
                            {pickupLoc.display_name}
                          </Popup>
                        </Marker>
                      )}
                      {dropoffLoc && (
                        <Marker position={[parseFloat(dropoffLoc.lat), parseFloat(dropoffLoc.lon)]} icon={goldIcon}>
                          <Popup className="text-xs">
                            <span className="font-bold text-gold-500 block mb-1">Dropoff</span>
                            {dropoffLoc.display_name}
                          </Popup>
                        </Marker>
                      )}
                      <MapBounds pickup={pickupLoc} dropoff={dropoffLoc} />
                    </MapContainer>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center flex-col text-gray-500 z-10">
                      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop")', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'grayscale(100%) contrast(120%)' }}></div>
                      <MapPin size={48} className="mb-4 opacity-20 relative z-10" />
                      <p className="font-serif text-lg relative z-10">Enter locations to view route</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* STEP 2: SELECT VEHICLE */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                  <h3 className="text-2xl font-serif text-gray-900">Select Vehicle</h3>
                  <button className="text-xs uppercase tracking-widest text-gold-500 hover:text-gray-900 transition-colors">Show Filters</button>
                </div>
                <p className="text-sm text-gray-500">Select vehicle type by clicking on vehicle image</p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-h-[600px] overflow-y-auto pr-2">
                  {VEHICLES.map((v) => (
                    <motion.div 
                      key={v.id}
                      onClick={() => updateForm('vehicleId', v.id)}
                      whileHover={{ scale: 1.02, rotateY: 2, rotateX: 2, z: 10 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      style={{ transformPerspective: 1000 }}
                      className={`relative cursor-pointer border transition-all duration-300 rounded-xl overflow-hidden group bg-white ${
                        formData.vehicleId === v.id ? 'border-gold-500 shadow-xl shadow-gold-500/20' : 'border-gray-200 hover:border-gray-300 hover:shadow-2xl hover:shadow-gold-500/10'
                      }`}
                    >
                      <div className="h-40 overflow-hidden relative">
                        <img src={v.img} alt={v.name} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent" />
                      </div>
                      <div className="p-5 bg-white">
                        <h4 className="font-serif text-lg text-gray-900 mb-4">{v.name}</h4>
                        <div className="flex items-center justify-between">
                          <div className="flex gap-4 text-gray-500 text-sm">
                            <div className="flex items-center gap-1"><Users size={14} className="text-gold-500"/> {v.pax}</div>
                            <div className="flex items-center gap-1"><Briefcase size={14} className="text-gold-500"/> {v.bags}</div>
                          </div>
                          <div className="text-gold-500 font-serif text-xl">${v.price.toLocaleString('en-US', {minimumFractionDigits: 2})}</div>
                        </div>
                      </div>
                      {formData.vehicleId === v.id && (
                        <div className="absolute top-3 right-3 bg-gold-500 text-white p-1 rounded-full">
                          <CheckCircle2 size={16} />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                  <button onClick={() => setStep(1)} className="text-gray-500 hover:text-gray-900 uppercase tracking-widest text-xs font-medium flex items-center gap-2 transition-colors">
                    <ChevronLeft size={16} /> Back
                  </button>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <span className="block text-xs text-gray-500 uppercase tracking-widest">Estimated Price</span>
                      <span className="text-2xl font-serif text-gold-500">
                        {selectedVehicle ? `$${selectedVehicle.price.toLocaleString('en-US', {minimumFractionDigits: 2})}` : '$0.00'}
                      </span>
                    </div>
                    <button 
                      onClick={() => setStep(3)}
                      disabled={!formData.vehicleId}
                      className="bg-gold-500 text-white px-8 py-4 uppercase tracking-widest font-medium hover:bg-gold-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      Continue <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 3: PAYMENT & CONFIRM */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                  
                  {/* Form Fields */}
                  <div className="lg:col-span-2 space-y-10">
                    {/* Passenger Info */}
                    <div>
                      <h3 className="text-xl font-serif text-gray-900 border-b border-gray-200 pb-4 mb-6">Passenger Info</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">*First Name</label>
                          <input type="text" className="w-full glass-input px-4 py-3 text-sm rounded-sm" />
                        </div>
                        <div>
                          <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">*Last Name</label>
                          <input type="text" className="w-full glass-input px-4 py-3 text-sm rounded-sm" />
                        </div>
                        <div>
                          <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Mobile Phone</label>
                          <input type="tel" className="w-full glass-input px-4 py-3 text-sm rounded-sm" />
                        </div>
                        <div>
                          <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Email</label>
                          <input type="email" className="w-full glass-input px-4 py-3 text-sm rounded-sm" />
                        </div>
                        <div>
                          <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Alias / Name Sign</label>
                          <input type="text" className="w-full glass-input px-4 py-3 text-sm rounded-sm" />
                        </div>
                      </div>
                    </div>

                    {/* Payment Option */}
                    <div>
                      <h3 className="text-xl font-serif text-gray-900 border-b border-gray-200 pb-4 mb-6">Payment Option</h3>
                      <div className="space-y-6">
                        <div>
                          <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">*Payment Method</label>
                          <select className="w-full glass-input px-4 py-3 text-sm rounded-sm appearance-none">
                            <option value="cc" className="bg-white">Credit Card</option>
                            <option value="invoice" className="bg-white">Corporate Invoice</option>
                          </select>
                        </div>
                        <div className="bg-white border border-gray-200 p-6 rounded-sm">
                          <p className="text-sm text-gray-500 mb-4">Card Detail: No card information provided</p>
                          <button className="flex items-center gap-2 text-gold-500 hover:text-gray-900 transition-colors text-sm uppercase tracking-widest font-medium">
                            <CreditCard size={16} /> Add Card
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Special Instructions */}
                    <div>
                      <h3 className="text-xl font-serif text-gray-900 border-b border-gray-200 pb-4 mb-6">Special Instructions</h3>
                      <textarea rows={4} className="w-full glass-input px-4 py-3 text-sm rounded-sm" placeholder="Any special requests or instructions..."></textarea>
                    </div>
                  </div>

                  {/* Summary Sidebar */}
                  <div className="lg:col-span-1">
                    <div className="bg-white border border-gray-200 p-6 rounded-sm sticky top-24 shadow-sm">
                      <h4 className="font-serif text-xl text-gray-900 mb-6">Trip Summary</h4>
                      
                      <div className="space-y-4 mb-8">
                        <div>
                          <span className="block text-xs text-gray-500 uppercase tracking-widest mb-1">Vehicle</span>
                          <span className="text-sm text-gray-900">{selectedVehicle?.name}</span>
                        </div>
                        <div>
                          <span className="block text-xs text-gray-500 uppercase tracking-widest mb-1">Date & Time</span>
                          <span className="text-sm text-gray-900">{formData.date} at {formData.time}</span>
                        </div>
                        <div>
                          <span className="block text-xs text-gray-500 uppercase tracking-widest mb-1">Route</span>
                          <span className="text-sm text-gray-900 block truncate" title={formData.pickup}>{formData.pickup.split(',')[0]}</span>
                          <span className="text-gold-500 text-xs my-1 block">↓</span>
                          <span className="text-sm text-gray-900 block truncate" title={formData.dropoff}>{formData.dropoff.split(',')[0]}</span>
                        </div>
                      </div>

                      <div className="border-t border-gray-200 pt-6 mb-8">
                        <span className="block text-xs text-gray-500 uppercase tracking-widest mb-2">Estimated Price</span>
                        <span className="text-3xl font-serif text-gold-500">
                          {selectedVehicle ? `$${selectedVehicle.price.toLocaleString('en-US', {minimumFractionDigits: 2})}` : '$0.00'}
                        </span>
                      </div>

                      <button className="w-full bg-gold-500 text-white py-4 uppercase tracking-widest font-medium hover:bg-gold-600 transition-colors flex items-center justify-center gap-2">
                        Request Quote
                      </button>
                      
                      <button onClick={() => setStep(2)} className="w-full mt-4 text-gray-500 hover:text-gray-900 uppercase tracking-widest text-xs font-medium transition-colors">
                        Back to Vehicles
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
