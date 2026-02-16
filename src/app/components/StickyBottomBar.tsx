import { motion } from "motion/react";
import { MessageCircle, Calendar, Phone } from "lucide-react";

export function StickyBottomBar() {
  const handleWhatsApp = () => {
    window.open("https://wa.me/919999999999?text=Hi, I want to book an appointment", "_blank");
  };

  const handleCall = () => {
    window.location.href = "tel:+919999999999";
  };

  const handleBookNow = () => {
    const bookingSection = document.getElementById("booking-section");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 md:pb-6 md:hidden"
    >
      <div className="max-w-md mx-auto">
        <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border border-pink-200 p-3">
          <div className="flex items-center justify-between gap-2">
            {/* WhatsApp Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleWhatsApp}
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#25D366] text-white rounded-2xl shadow-lg transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm">WhatsApp</span>
            </motion.button>

            {/* Book Now Button (Primary) */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBookNow}
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-[#FF4F8B] to-[#FF6B9D] text-white rounded-2xl shadow-lg shadow-pink-300/50 transition-all duration-300"
              animate={{
                boxShadow: [
                  "0 10px 30px rgba(255, 79, 139, 0.3)",
                  "0 10px 40px rgba(255, 79, 139, 0.5)",
                  "0 10px 30px rgba(255, 79, 139, 0.3)",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Calendar className="w-5 h-5" />
              <span className="text-sm">Book Now</span>
            </motion.button>

            {/* Call Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCall}
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-2xl shadow-lg transition-all duration-300"
            >
              <Phone className="w-5 h-5" />
              <span className="text-sm">Call</span>
            </motion.button>
          </div>
        </div>

        {/* Glow effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-[#FF4F8B] to-[#FF6B9D] rounded-3xl blur-xl opacity-20 -z-10"
          animate={{
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>
    </motion.div>
  );
}
