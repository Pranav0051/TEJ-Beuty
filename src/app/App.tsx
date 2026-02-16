import { Toaster } from "sonner";
import { HeroSection } from "./components/HeroSection";
import { TrustStrip } from "./components/TrustStrip";
import { BeforeAfterSection } from "./components/BeforeAfterSection";
import { ServicesSection } from "./components/ServicesSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { VideoSection } from "./components/VideoSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { OffersSection } from "./components/OffersSection";
import { BookingSection } from "./components/BookingSection";
import { StickyBottomBar } from "./components/StickyBottomBar";
import { Navbar } from "./components/Navbar";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Toaster position="top-center" richColors />

      {/* Hero Section */}
      <HeroSection />

      {/* Trust Strip */}
      <TrustStrip />

      {/* Before/After Gallery */}
      <BeforeAfterSection />

      {/* Services */}
      <ServicesSection />

      {/* How It Works */}
      <HowItWorksSection />

      {/* Video/Reels Section */}
      <VideoSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Offers */}
      <OffersSection />

      {/* Booking Form */}
      <div id="booking-section">
        <BookingSection />
      </div>

      {/* Footer info */}
      <footer className="bg-gradient-to-br from-pink-50 to-white py-12 px-4 border-t border-pink-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl text-[#FF4F8B] mb-2">Tej Beauty Clinic</h3>
            <p className="text-gray-600 mb-4">
              Hadapsar, Pune, Maharashtra 411028
            </p>
            <div className="flex items-center justify-center gap-6 text-sm text-gray-600">
              <a href="tel:+919999999999" className="hover:text-[#FF4F8B] transition-colors">
                📞 +91 99999 99999
              </a>
              <span>|</span>
              <span>⏰ Mon-Sun: 10 AM - 8 PM</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="text-center">
              <h4 className="text-sm text-gray-800 mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <a href="#services" className="hover:text-[#FF4F8B] transition-colors">
                    Our Services
                  </a>
                </li>
                <li>
                  <a href="#testimonials" className="hover:text-[#FF4F8B] transition-colors">
                    Testimonials
                  </a>
                </li>
                <li>
                  <a href="#offers" className="hover:text-[#FF4F8B] transition-colors">
                    Special Offers
                  </a>
                </li>
              </ul>
            </div>

            <div className="text-center">
              <h4 className="text-sm text-gray-800 mb-3">Popular Treatments</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Korean Glass Skin</li>
                <li>Acne Scar Treatment</li>
                <li>IV Glutathione</li>
              </ul>
            </div>

            <div className="text-center">
              <h4 className="text-sm text-gray-800 mb-3">Follow Us</h4>
              <div className="flex justify-center gap-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="text-center text-xs text-gray-500 border-t border-pink-100 pt-6">
            <p>© 2026 Tej Beauty Clinic. All rights reserved.</p>
            <p className="mt-2">
              Certified dermatologist-supervised treatments | Safe & FDA-approved procedures
            </p>
          </div>
        </div>
      </footer>

      {/* Sticky Bottom Bar */}
      <StickyBottomBar />
    </div>
  );
}
