import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import RoomsGallery from './components/RoomsGallery';
import Amenities from './components/Amenities';
import BookingWidget from './components/BookingWidget';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-luxury-beige font-sans antialiased text-luxury-charcoal selection:bg-luxury-gold/30 selection:text-luxury-charcoal">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <About />

      {/* Rooms & Gallery Section */}
      <RoomsGallery />

      {/* Amenities Section */}
      <Amenities />

      {/* Booking Form Section */}
      <BookingWidget />

      {/* Footer & Location Section */}
      <Footer />
    </div>
  );
}

export default App;
