import { motion } from 'framer-motion';
import {
  Bed,
  Waves,
  Trees,
  Wind,
  Wifi,
  Utensils,
  Sparkles,
  Shield,
  Coffee,
  Tv
} from 'lucide-react';

export default function Amenities() {
  const amenitiesList = [
    {
      icon: Bed,
      title: '2 Deluxe Bedrooms',
      desc: 'Featuring premium king beds, fine linens, and garden-facing terraces.'
    },
    {
      icon: Waves,
      title: 'Private Pool',
      desc: 'Exclusive, pristine swimming pool perfect for tropical relaxation.'
    },
    {
      icon: Trees,
      title: 'Tropical Garden',
      desc: 'Lush green landscaping for quiet morning strolls and complete seclusion.'
    },
    {
      icon: Wind,
      title: 'Full Air Conditioning',
      desc: 'Individually climate-controlled spaces for optimal comfort.'
    },
    {
      icon: Wifi,
      title: 'High-Speed Wi-Fi',
      desc: 'Complimentary high-speed fiber internet throughout the property.'
    },
    {
      icon: Utensils,
      title: 'Chef Kitchen',
      desc: 'Fully equipped concrete countertops kitchen with dining utilities.'
    },
    {
      icon: Sparkles,
      title: 'Daily Housekeeping',
      desc: 'Meticulous cleaning services provided daily to keep your stay flawless.'
    },
    {
      icon: Shield,
      title: 'Secure Haven',
      desc: 'Fully private villa with secure fencing, CCTV, and gated entrance.'
    }
  ];

  return (
    <section id="amenities" className="py-24 bg-luxury-beige">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-luxury-gold" />
              <span className="text-luxury-gold tracking-[0.25em] uppercase text-xs font-semibold">
                Designed for Comfort
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl text-luxury-charcoal font-serif tracking-wide">
              Every Amenity, Carefully Curated
            </h2>
          </div>
          <p className="text-luxury-charcoal/60 font-light max-w-sm text-sm md:text-base">
            From essential connectivity to luxury relaxation, we provide everything needed for a seamless tropical experience.
          </p>
        </div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {amenitiesList.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: idx * 0.05, duration: 0.5 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="glass-card p-8 rounded-2xl flex flex-col justify-between h-64 hover:shadow-xl transition-shadow duration-300 group"
              >
                <div>
                  <div className="w-12 h-12 bg-luxury-gold/10 rounded-xl flex items-center justify-center text-luxury-gold group-hover:bg-luxury-gold group-hover:text-white transition-all duration-300 mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-serif text-luxury-charcoal font-semibold mb-2">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm text-luxury-charcoal/60 font-light leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
