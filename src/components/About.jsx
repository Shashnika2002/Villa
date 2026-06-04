import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-luxury-beige">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Text Content Area */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="h-[1px] w-8 bg-luxury-gold" />
              <span className="text-luxury-gold tracking-[0.25em] uppercase text-xs font-semibold">
                Tropical Serenity
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-3xl md:text-5xl text-luxury-charcoal font-serif tracking-wide leading-tight mb-8"
            >
              Unwind in a Curated Haven of Earthly Elegance
            </motion.h2>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="space-y-6 text-luxury-charcoal/70 font-light leading-relaxed text-base md:text-lg"
            >
              <p>
                Nestled in the vibrant coastal enclave of <strong className="text-luxury-charcoal font-medium">Ahangama</strong>, Villa Earth offers a refined escape that seamlessly blends minimalist architecture with lush tropical beauty. This boutique 2-bedroom private residence represents the ultimate Sri Lankan getaway.
              </p>
              <p>
                Each corner is custom-designed using organic textures, warm plaster walls, and rich local hardwoods. Outside, your private swimming pool glistens under the palm canopy, framed by a meticulously landscaped garden designed for complete peace and seclusion.
              </p>
              <p>
                Whether you are sipping fresh king coconut by the poolside, listening to the morning birds, or catching world-class surf breaks just minutes away, Villa Earth is your sanctuary of quiet luxury.
              </p>
            </motion.div>

            {/* Micro Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="grid grid-cols-3 gap-6 pt-10 mt-10 border-t border-luxury-charcoal/10"
            >
              <div>
                <span className="block font-serif text-3xl text-luxury-gold">2</span>
                <span className="text-xs uppercase tracking-widest text-luxury-charcoal/50">Bedrooms</span>
              </div>
              <div>
                <span className="block font-serif text-3xl text-luxury-gold">100%</span>
                <span className="text-xs uppercase tracking-widest text-luxury-charcoal/50">Private Pool</span>
              </div>
              <div>
                <span className="block font-serif text-3xl text-luxury-gold">Lush</span>
                <span className="text-xs uppercase tracking-widest text-luxury-charcoal/50">Garden</span>
              </div>
            </motion.div>
          </div>

          {/* Staggered Image Grid */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 relative mt-8 lg:mt-0">
            {/* Background Decorative Frame */}
            <div className="absolute inset-4 border border-luxury-gold/20 -z-10 pointer-events-none rounded-2xl" />

            {/* Outdoor / Pool view Image (Main) */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="col-span-8 image-zoom-container rounded-2xl shadow-xl overflow-hidden aspect-[4/5] z-10"
            >
              <img
                src="/outdoor.avif"
                alt="Villa Earth Outdoor and Garden View"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </motion.div>

            {/* Sofa / Lounge Image (Secondary, Staggered) */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="col-span-6 col-start-7 -mt-24 sm:-mt-36 image-zoom-container rounded-2xl shadow-2xl overflow-hidden aspect-[3/4] z-20 border-4 border-luxury-beige"
            >
              <img
                src="/sofa.avif"
                alt="Villa Earth Minimalist Sofa Interior"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
