import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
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
    <footer id="location" className="bg-[#121614] text-white pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute left-1/2 bottom-0 transform -translate-x-1/2 w-[600px] h-[300px] bg-luxury-green/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 pb-16 border-b border-white/5">
          
          {/* Column 1: Brand details */}
          <div className="md:col-span-4 flex flex-col items-start">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-luxury-gold/50">
                <img
                  src="/Logo/logo.jpg"
                  alt="Villa Earth Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-serif tracking-widest text-lg font-semibold leading-none">
                  VILLA EARTH
                </span>
                <span className="text-[10px] text-luxury-gold tracking-[0.25em] uppercase mt-0.5">
                  Ahangama
                </span>
              </div>
            </div>
            <p className="text-white/60 font-light text-sm leading-relaxed mb-6 max-w-sm">
              A minimalist tropical sanctuary located in Ahangama, designed for slow living, luxury, and tranquility. Experience Sri Lanka in its purest form.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-luxury-gold hover:text-luxury-charcoal text-white flex items-center justify-center transition-colors duration-300 border border-white/5"
                aria-label="Follow us on Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                </svg>
              </a>
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-luxury-gold hover:text-luxury-charcoal text-white flex items-center justify-center transition-colors duration-300 border border-white/5"
                aria-label="Follow us on Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation links */}
          <div className="md:col-span-3 md:col-start-6">
            <h4 className="text-luxury-gold uppercase tracking-widest text-xs font-semibold mb-6">
              Navigation
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleScrollTo(e, '#about')}
                  className="text-white/60 hover:text-white transition-colors duration-300 text-sm font-light"
                >
                  About Villa
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  onClick={(e) => handleScrollTo(e, '#gallery')}
                  className="text-white/60 hover:text-white transition-colors duration-300 text-sm font-light"
                >
                  Rooms & Gallery
                </a>
              </li>
              <li>
                <a
                  href="#amenities"
                  onClick={(e) => handleScrollTo(e, '#amenities')}
                  className="text-white/60 hover:text-white transition-colors duration-300 text-sm font-light"
                >
                  Amenities
                </a>
              </li>
              <li>
                <a
                  href="#booking"
                  onClick={(e) => handleScrollTo(e, '#booking')}
                  className="text-white/60 hover:text-white transition-colors duration-300 text-sm font-light font-semibold text-luxury-gold"
                >
                  Book Your Stay
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact details */}
          <div className="md:col-span-4">
            <h4 className="text-luxury-gold uppercase tracking-widest text-xs font-semibold mb-6">
              Get in Touch
            </h4>
            <ul className="space-y-4 text-white/70 font-light text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-luxury-gold shrink-0 mt-0.5" />
                <span>Villa Earth, Ahangama, Sri Lanka</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-luxury-gold shrink-0" />
                <a href="mailto:info@villaearthahangama.com" className="hover:text-white transition-colors">
                  info@villaearthahangama.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-luxury-gold shrink-0" />
                <a href="tel:+94767037481" className="hover:text-white transition-colors">
                  +94 76 703 7481
                </a>
              </li>
              <li className="pt-2">
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-luxury-gold hover:text-white border-b border-luxury-gold/30 hover:border-white transition-colors pb-0.5 uppercase tracking-widest font-semibold"
                >
                  Google Maps Location
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom / Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-10 text-xs text-white/40 tracking-wider">
          <p>© {currentYear} Villa Earth. All Rights Reserved.</p>
          <p className="mt-2 sm:mt-0 uppercase font-light">
            Designed for Quiet Luxury in Sri Lanka
          </p>
        </div>

      </div>
    </footer>
  );
}
