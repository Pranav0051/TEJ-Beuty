import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Target, Droplet, Syringe, Heart, Zap, ChevronDown } from "lucide-react";

export function ServicesSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const services = [
    {
      icon: Sparkles,
      name: "Korean Glass Skin",
      benefit: "Get that translucent, dewy glow",
      details: "Our signature treatment combines advanced hydration techniques with Korean skincare technology to give you that coveted glass skin look. Results visible in just 3-4 sessions.",
      price: "₹4,999",
    },
    {
      icon: Target,
      name: "Acne Scar Treatment",
      benefit: "Smooth texture & clear skin",
      details: "Advanced laser and microneedling treatments to reduce acne scars and improve skin texture. Customized plan based on scar type and severity.",
      price: "₹6,999",
    },
    {
      icon: Droplet,
      name: "Pigmentation Correction",
      benefit: "Even skin tone & radiance",
      details: "Target dark spots, melasma, and uneven skin tone with our specialized pigmentation treatments using medical-grade products and technology.",
      price: "₹5,499",
    },
    {
      icon: Syringe,
      name: "IV Glutathione",
      benefit: "Full body brightening & detox",
      details: "Powerful antioxidant therapy delivered directly into your bloodstream for maximum absorption. Brightens skin from within and boosts immunity.",
      price: "₹3,999",
    },
    {
      icon: Heart,
      name: "Bridal Glow Package",
      benefit: "Look flawless on your big day",
      details: "Comprehensive pre-wedding package including glass skin treatment, hydration therapy, and personalized skin prep. Start 2-3 months before wedding.",
      price: "₹24,999",
    },
    {
      icon: Zap,
      name: "Laser Hair Reduction",
      benefit: "Permanent hair-free skin",
      details: "Advanced laser technology for safe and effective hair removal. Suitable for all skin types. Package includes multiple sessions for best results.",
      price: "₹8,999",
    },
  ];

  return (
    <section id="services" className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl mb-4 text-[#1A1A1A]">
            Our Premium Services
          </h2>
          <p className="text-gray-600">Clinically proven treatments for visible results</p>
        </motion.div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                className="bg-gradient-to-br from-white to-pink-50/50 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-pink-100 cursor-pointer transition-all duration-300 hover:shadow-xl"
                style={{
                  transform: expandedIndex === index ? "translateY(-2px)" : "translateY(0)",
                }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FF4F8B] to-[#FF6B9D] flex items-center justify-center flex-shrink-0 shadow-lg shadow-pink-300/50">
                    <service.icon className="w-6 h-6 text-white" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="text-lg text-[#1A1A1A]">{service.name}</h3>
                      <span className="text-[#FF4F8B] ml-4">{service.price}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{service.benefit}</p>

                    <AnimatePresence>
                      {expandedIndex === index && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-3 border-t border-pink-200 mt-3">
                            <p className="text-sm text-gray-700 leading-relaxed">{service.details}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <motion.div
                    animate={{ rotate: expandedIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-5 h-5 text-[#FF4F8B]" />
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
