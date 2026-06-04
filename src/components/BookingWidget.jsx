import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, MessageSquareCode, ShieldCheck, HelpCircle } from 'lucide-react';

export default function BookingWidget() {
  const today = new Date().toISOString().split('T')[0];
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState('2');
  const [minCheckOut, setMinCheckOut] = useState(today);
  const [formError, setFormError] = useState('');

  // Handle changing check-in date
  useEffect(() => {
    if (checkIn) {
      // Calculate day after check-in
      const checkInDateObj = new Date(checkIn);
      checkInDateObj.setDate(checkInDateObj.getDate() + 1);
      const nextDayStr = checkInDateObj.toISOString().split('T')[0];
      setMinCheckOut(nextDayStr);

      // If checkout is before new minimum, reset checkout
      if (checkOut && checkOut <= checkIn) {
        setCheckOut(nextDayStr);
      }
    } else {
      setMinCheckOut(today);
    }
  }, [checkIn]);

  const handleBookViaWhatsApp = (e) => {
    e.preventDefault();
    setFormError('');

    // Validations
    if (!checkIn) {
      setFormError('Please select a Check-in date.');
      return;
    }
    if (!checkOut) {
      setFormError('Please select a Check-out date.');
      return;
    }
    if (new Date(checkOut) <= new Date(checkIn)) {
      setFormError('Check-out date must be after Check-in date.');
      return;
    }

    // Format dates for display
    const formatDate = (dateStr) => {
      const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
      return new Date(dateStr).toLocaleDateString('en-US', options);
    };

    const formattedCheckIn = formatDate(checkIn);
    const formattedCheckOut = formatDate(checkOut);

    // Construct Whatsapp Message
    const message = `Hi Villa Earth! I would like to book the villa. Here are my details:
- Check-in: ${formattedCheckIn}
- Check-out: ${formattedCheckOut}
- Adults: ${adults}`;

    // Encode URL and redirect
    const encodedMsg = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/94767037481?text=${encodedMsg}`;

    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="booking" className="py-24 bg-[#1E2321] text-white relative overflow-hidden">
      {/* Decorative blurry green background spot */}
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-luxury-green/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute left-0 top-0 w-96 h-96 bg-luxury-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Text details / Information */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-luxury-gold" />
              <span className="text-luxury-gold tracking-[0.25em] uppercase text-xs font-semibold">
                Reservations
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-serif tracking-wide mb-6">
              Begin Your Journey to Quiet Luxury
            </h2>

            <p className="text-white/70 font-light leading-relaxed mb-8">
              Villa Earth operates as an exclusive-use private residence. Bookings are processed directly with our villa hosts via WhatsApp to ensure a highly personalized guest experience, transparent rates, and custom concierge additions.
            </p>

            {/* Quick specifications list */}
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-white/5 p-2 rounded-lg text-luxury-gold mt-1">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Direct Host Support</h4>
                  <p className="text-xs text-white/50 font-light mt-0.5">Speak directly to check details, meals, transport, and custom requests.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/5 p-2 rounded-lg text-luxury-gold mt-1">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Flexible Schedules</h4>
                  <p className="text-xs text-white/50 font-light mt-0.5">Standard Check-in is 2:00 PM, Check-out 11:00 AM. Inquire about early check-in options.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/5 p-2 rounded-lg text-luxury-gold mt-1">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Maximum Occupancy</h4>
                  <p className="text-xs text-white/50 font-light mt-0.5">Accommodates up to 4 adults comfortably across 2 independent bedrooms.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Widget Form Card */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-card-dark p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl relative"
            >
              <h3 className="text-2xl font-serif text-white mb-8 border-b border-white/10 pb-4">
                Select Your Dates
              </h3>

              {formError && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-sm px-4 py-3 rounded-xl mb-6 font-light">
                  {formError}
                </div>
              )}

              <form onSubmit={handleBookViaWhatsApp} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Check-In Date */}
                  <div className="flex flex-col">
                    <label className="text-xs uppercase tracking-widest text-white/60 mb-2 font-medium flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-luxury-gold" />
                      Check-In Date
                    </label>
                    <input
                      type="date"
                      min={today}
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="bg-white/5 hover:bg-white/10 border border-white/15 focus:border-luxury-gold rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors duration-300 w-full color-scheme-dark"
                      required
                    />
                  </div>

                  {/* Check-Out Date */}
                  <div className="flex flex-col">
                    <label className="text-xs uppercase tracking-widest text-white/60 mb-2 font-medium flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-luxury-gold" />
                      Check-Out Date
                    </label>
                    <input
                      type="date"
                      min={minCheckOut}
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="bg-white/5 hover:bg-white/10 border border-white/15 focus:border-luxury-gold rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors duration-300 w-full color-scheme-dark"
                      required
                    />
                  </div>
                </div>

                {/* Guests count */}
                <div className="flex flex-col">
                  <label className="text-xs uppercase tracking-widest text-white/60 mb-2 font-medium flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-luxury-gold" />
                    Number of Guests (Adults)
                  </label>
                  <select
                    value={adults}
                    onChange={(e) => setAdults(e.target.value)}
                    className="bg-white/5 hover:bg-white/10 border border-white/15 focus:border-luxury-gold rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors duration-300 w-full appearance-none cursor-pointer"
                  >
                    <option value="1" className="bg-[#1E2321] text-white">1 Adult</option>
                    <option value="2" className="bg-[#1E2321] text-white">2 Adults</option>
                    <option value="3" className="bg-[#1E2321] text-white">3 Adults</option>
                    <option value="4" className="bg-[#1E2321] text-white">4 Adults</option>
                  </select>
                </div>

                {/* Details calculation / Info box */}
                {checkIn && checkOut && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="bg-luxury-gold/5 border border-luxury-gold/20 rounded-xl p-4 text-xs font-light text-white/80 flex flex-col gap-1"
                  >
                    <span className="font-semibold text-luxury-gold">Reservation Summary:</span>
                    <span>
                      Stay Duration: {Math.max(1, Math.round((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)))} night(s)
                    </span>
                    <span>Guests: {adults} Adult(s)</span>
                  </motion.div>
                )}

                {/* CTA Button */}
                <button
                  type="submit"
                  className="w-full bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-charcoal font-medium text-xs sm:text-sm uppercase tracking-widest py-4.5 rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 font-sans cursor-pointer"
                >
                  <MessageSquareCode className="w-5 h-5" />
                  Book via WhatsApp
                </button>
              </form>

              <div className="mt-6 text-center">
                <span className="text-[10px] text-white/40 uppercase tracking-wider flex items-center justify-center gap-1.5">
                  <HelpCircle className="w-3.5 h-3.5" />
                  No immediate payments charged. Speak directly with hosts.
                </span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
