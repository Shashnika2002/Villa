import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X, ChevronRight, ChevronLeft } from 'lucide-react';

export default function RoomsGallery() {
  const [activeImageIdx, setActiveImageIdx] = useState(null);

  const galleryItems = [
    {
      src: '/Rooms/Room.avif',
      title: 'Master Sanctuary',
      category: 'Bedroom',
      desc: 'King size bed with Belgian linen, private garden view and natural air flow.',
      aspect: 'md:col-span-8 md:row-span-2 aspect-[16/10]'
    },
    {
      src: '/Rooms/Room1.avif',
      title: 'Guest Suite',
      category: 'Bedroom',
      desc: 'Refined concrete finishes, queen size premium mattress, custom cabinetry.',
      aspect: 'md:col-span-4 aspect-[4/3]'
    },
    {
      src: '/Rooms/bathroom.avif',
      title: 'Garden Bathroom',
      category: 'Bathroom',
      desc: 'Open-concept bathroom featuring raw cement details and rainfall shower.',
      aspect: 'md:col-span-4 aspect-[4/3]'
    },
    {
      src: '/pool.avif',
      title: 'Private Plunge Pool',
      category: 'Outdoor',
      desc: 'Glittering pool surrounded by lush tropical palms and luxury loungers.',
      aspect: 'md:col-span-4 aspect-[4/5] md:row-span-2'
    },
    {
      src: '/Lounge.avif',
      title: 'Lounge Area',
      category: 'Living',
      desc: 'Seamless indoor-outdoor lounge space featuring handmade rattan custom furniture.',
      aspect: 'md:col-span-8 aspect-[16/10]'
    },
    {
      src: '/kitchen.avif',
      title: 'Bespoke Concrete Kitchen',
      category: 'Living',
      desc: 'Fully equipped minimalist kitchen with terrazzo and concrete highlights.',
      aspect: 'md:col-span-12 aspect-[21/9]'
    }
  ];

  const openLightbox = (idx) => {
    setActiveImageIdx(idx);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setActiveImageIdx(null);
    document.body.style.overflow = 'auto';
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setActiveImageIdx((prev) => (prev === galleryItems.length - 1 ? 0 : prev + 1));
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setActiveImageIdx((prev) => (prev === 0 ? galleryItems.length - 1 : prev - 1));
  };

  return (
    <section id="gallery" className="py-24 bg-[#1E2321] text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-luxury-gold tracking-[0.3em] uppercase text-xs font-semibold block mb-3">
            The Living Spaces
          </span>
          <h2 className="text-3xl md:text-5xl font-serif tracking-wide mb-6">
            Designed for Serene Living
          </h2>
          <p className="text-white/60 font-light text-sm md:text-base">
            Every room at Villa Earth has been crafted with attention to texture, materiality, and comfort. Explore the spaces that will become your home.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              onClick={() => openLightbox(idx)}
              className={`${item.aspect} relative group cursor-pointer overflow-hidden rounded-2xl border border-white/5 bg-luxury-charcoal`}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal via-transparent to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300 z-10" />

              {/* Image */}
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />

              {/* Hover Details */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 z-20">
                <span className="text-luxury-gold text-xs uppercase tracking-widest font-semibold mb-2 transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  {item.category}
                </span>
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-xl font-serif text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-white/60 text-xs md:text-sm font-light max-w-md hidden md:block opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      {item.desc}
                    </p>
                  </div>
                  <div className="bg-white/10 p-2.5 rounded-full backdrop-blur-md border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-luxury-gold hover:text-luxury-charcoal">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeImageIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            {/* Top Bar info */}
            <div className="absolute top-6 left-6 right-6 flex justify-between items-center text-white z-20">
              <div>
                <span className="text-luxury-gold uppercase tracking-widest text-[10px] font-semibold">
                  {galleryItems[activeImageIdx].category}
                </span>
                <h4 className="text-lg font-serif">
                  {galleryItems[activeImageIdx].title}
                </h4>
              </div>
              <button
                onClick={closeLightbox}
                className="bg-white/10 hover:bg-luxury-gold hover:text-luxury-charcoal text-white rounded-full p-3 transition-colors duration-300 border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Previous Button */}
            <button
              onClick={prevImage}
              className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/5 hover:bg-luxury-gold hover:text-luxury-charcoal text-white rounded-full p-4 transition-colors duration-300 border border-white/5 z-20 hidden md:block"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Lightbox Image Container */}
            <motion.div
              key={activeImageIdx}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              className="max-w-5xl max-h-[75vh] md:max-h-[80vh] w-full h-full relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={galleryItems[activeImageIdx].src}
                alt={galleryItems[activeImageIdx].title}
                className="w-full h-full object-contain rounded-lg"
              />
              <div className="text-center mt-6 max-w-xl mx-auto px-4">
                <p className="text-white/70 text-sm md:text-base font-light">
                  {galleryItems[activeImageIdx].desc}
                </p>
              </div>
            </motion.div>

            {/* Next Button */}
            <button
              onClick={nextImage}
              className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/5 hover:bg-luxury-gold hover:text-luxury-charcoal text-white rounded-full p-4 transition-colors duration-300 border border-white/5 z-20 hidden md:block"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Mobile swipe indicator */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40 text-[10px] tracking-widest uppercase md:hidden">
              Tap outside to close
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
