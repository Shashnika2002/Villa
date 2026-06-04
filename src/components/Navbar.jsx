import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Amenities', href: '#amenities' },
    { name: 'Location', href: '#location' },
  ];

  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(targetId);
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
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'glass-nav py-3 shadow-lg'
            : 'bg-gradient-to-b from-[#1a1f1d]/70 to-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo & Brand */}
          <a
            href="#"
            onClick={(e) => handleScrollTo(e, '#root')}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden border border-luxury-gold/50 group-hover:border-luxury-gold transition-colors duration-300">
              <img
                src="/Logo/logo.jpg"
                alt="Villa Earth Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-serif tracking-widest text-lg font-semibold leading-none group-hover:text-luxury-gold transition-colors duration-300">
                VILLA EARTH
              </span>
              <span className="text-[10px] text-luxury-gold tracking-[0.25em] leading-none uppercase mt-0.5">
                Ahangama
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="text-white/80 hover:text-luxury-gold text-sm tracking-wider font-light transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#booking"
              onClick={(e) => handleScrollTo(e, '#booking')}
              className="bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-charcoal font-medium text-xs uppercase tracking-widest px-6 py-3 rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Navigation Toggle */}
          <div className="flex md:hidden items-center gap-4">
            <a
              href="https://wa.me/94767037481"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-luxury-gold transition-colors p-2"
              aria-label="Contact via WhatsApp"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-luxury-gold transition-colors focus:outline-none p-1"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-luxury-charcoal pt-24 px-8 pb-12 flex flex-col justify-between md:hidden"
          >
            <div className="flex flex-col gap-6 mt-8">
              {navLinks.map((link, idx) => (
                <motion.a
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="text-white/80 hover:text-luxury-gold text-2xl font-serif tracking-wide border-b border-white/10 pb-3"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <a
                href="#booking"
                onClick={(e) => handleScrollTo(e, '#booking')}
                className="w-full text-center bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-charcoal font-medium text-sm uppercase tracking-widest py-4 rounded-full transition-colors shadow-md"
              >
                Book Your Stay
              </a>
              <div className="text-center text-xs text-white/40 mt-4 tracking-widest uppercase">
                Ahangama • Sri Lanka
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
