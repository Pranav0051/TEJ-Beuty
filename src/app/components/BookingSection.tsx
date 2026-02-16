import { useState } from "react";
import { motion } from "motion/react";
import { Calendar, User, Phone, Sparkles } from "lucide-react";
import { toast } from "sonner";

export function BookingSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    treatment: "",
    date: "",
  });

  const treatments = [
    "Korean Glass Skin",
    "Acne Scar Treatment",
    "Pigmentation Correction",
    "IV Glutathione",
    "Bridal Glow Package",
    "Laser Hair Reduction",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.phone || !formData.treatment) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Phone number validation
    if (formData.phone.length !== 10) {
      toast.error("Please enter a valid 10-digit phone number");
      return;
    }

    // Success - In a real app, this would send data to backend
    toast.success("Appointment request submitted! We'll call you within 2 hours.");

    // Reset form
    setFormData({
      name: "",
      phone: "",
      treatment: "",
      date: "",
    });
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-[#FF4F8B]" />
            <h2 className="text-3xl md:text-4xl text-[#1A1A1A]">
              Book Your Appointment
            </h2>
            <Sparkles className="w-8 h-8 text-[#FF4F8B]" />
          </div>
          <p className="text-gray-600">Start your glow journey today</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-pink-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name field */}
                <div>
                  <label className="block text-sm mb-2 text-gray-700">
                    Your Name <span className="text-[#FF4F8B]">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2">
                      <User className="w-5 h-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your full name"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#FF4F8B] focus:border-transparent transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Phone field */}
                <div>
                  <label className="block text-sm mb-2 text-gray-700">
                    Phone Number <span className="text-[#FF4F8B]">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2">
                      <Phone className="w-5 h-5 text-gray-400" />
                    </div>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, "");
                        if (value.length <= 10) {
                          setFormData({ ...formData, phone: value });
                        }
                      }}
                      placeholder="10-digit mobile number"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#FF4F8B] focus:border-transparent transition-all"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Treatment selection */}
              <div>
                <label className="block text-sm mb-2 text-gray-700">
                  Select Treatment <span className="text-[#FF4F8B]">*</span>
                </label>
                <select
                  value={formData.treatment}
                  onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                  className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#FF4F8B] focus:border-transparent transition-all appearance-none cursor-pointer"
                  required
                >
                  <option value="">Choose a treatment</option>
                  {treatments.map((treatment, index) => (
                    <option key={index} value={treatment}>
                      {treatment}
                    </option>
                  ))}
                </select>
              </div>

              {/* Preferred date */}
              <div>
                <label className="block text-sm mb-2 text-gray-700">
                  Preferred Date (Optional)
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2">
                    <Calendar className="w-5 h-5 text-gray-400" />
                  </div>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#FF4F8B] focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Submit button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(255, 79, 139, 0.3)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-[#FF4F8B] to-[#FF6B9D] text-white rounded-2xl shadow-lg shadow-pink-300/50 transition-all duration-300"
              >
                Confirm Appointment
              </motion.button>

              {/* Privacy note */}
              <p className="text-xs text-center text-gray-500">
                By submitting, you agree to receive appointment confirmation calls/messages from Tej Beauty Clinic
              </p>
            </form>
          </div>

          {/* Additional info cards */}
          <div className="grid grid-cols-3 gap-4 mt-8">
            {[
              { label: "Response", value: "2 Hours" },
              { label: "Availability", value: "7 Days" },
              { label: "Location", value: "Hadapsar" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 text-center border border-pink-100"
              >
                <p className="text-2xl text-[#FF4F8B] mb-1">{item.value}</p>
                <p className="text-xs text-gray-600">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
