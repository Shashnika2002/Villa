import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const handleScrollToBooking = (e) => {
    e.preventDefault();
    const element = document.querySelector('#booking');
    if (element) {
      const topOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-luxury-charcoal">
      {/* Background Image Container with Zoom effect */}
      <div className="absolute inset-0 w-full h-full">
        <motion.div
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.65 }}
          transition={{ duration: 2.2, ease: 'easeOut' }}
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: "url('/Hero/hero.avif')" }}
        />
        {/* Subtle Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal via-transparent to-black/35" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center max-w-4xl px-6 flex flex-col items-center">
        {/* Elegant pre-heading */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-luxury-gold tracking-[0.4em] uppercase text-xs sm:text-sm font-medium mb-4"
        >
          Exclusive 2-Bedroom Oasis
        </motion.span>

        {/* Brand Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-white text-5xl sm:text-7xl md:text-8xl font-serif tracking-wide mb-6 leading-tight luxury-text-glow"
        >
          Villa Earth
        </motion.h1>

        {/* Luxury Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 1.0 }}
          className="text-white/80 text-base sm:text-xl font-light tracking-wide max-w-2xl mb-12 font-sans"
        >
          A minimalist tropical sanctuary located in Ahangama, designed for slow living, comfort, and luxury.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#booking"
            onClick={handleScrollToBooking}
            className="bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-charcoal font-medium text-xs sm:text-sm uppercase tracking-widest px-10 py-4.5 rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 luxury-btn-hover"
          >
            Secure Your Booking
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="border border-white/30 hover:border-white text-white font-medium text-xs sm:text-sm uppercase tracking-widest px-8 py-4.5 rounded-full transition-all duration-300 backdrop-blur-sm"
          >
            Explore Villa
          </a>
        </motion.div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center cursor-pointer text-white/50 hover:text-white transition-colors duration-300"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span className="text-[10px] uppercase tracking-[0.25em] mb-2 font-light">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-5 h-5 text-luxury-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
