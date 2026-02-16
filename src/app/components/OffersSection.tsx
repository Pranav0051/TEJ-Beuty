import { motion } from "motion/react";
import { Tag, Sparkles, Gift } from "lucide-react";

export function OffersSection() {
  const offers = [
    {
      icon: Tag,
      title: "40% OFF",
      subtitle: "Korean Glass Skin",
      description: "Limited time offer on our signature treatment",
      badge: "SAVE ₹3000",
      gradient: "from-pink-500 to-rose-500",
    },
    {
      icon: Sparkles,
      title: "IV Drips",
      subtitle: "Starting ₹3,999",
      description: "Glutathione, Vitamin C & more",
      badge: "POPULAR",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Gift,
      title: "Free Consultation",
      subtitle: "Skin Analysis",
      description: "Complete skin assessment worth ₹1500",
      badge: "100% FREE",
      gradient: "from-rose-500 to-orange-500",
    },
  ];

  return (
    <section id="offers" className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl mb-4 text-[#1A1A1A]">
            Special Offers
          </h2>
          <p className="text-gray-600">Don't miss out on these exclusive deals</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {offers.map((offer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                transition: { duration: 0.3 },
              }}
              className="relative group"
            >
              {/* Floating animation */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.3,
                }}
              >
                <div
                  className={`relative bg-gradient-to-br ${offer.gradient} rounded-3xl p-6 shadow-xl overflow-hidden`}
                >
                  {/* Background pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full blur-2xl"></div>
                  </div>

                  {/* Badge */}
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full">
                    {offer.badge}
                  </div>

                  {/* Icon */}
                  <div className="relative mb-4">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center"
                    >
                      <offer.icon className="w-8 h-8 text-white" />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="relative text-white">
                    <h3 className="text-3xl mb-1">{offer.title}</h3>
                    <p className="text-xl mb-3 opacity-90">{offer.subtitle}</p>
                    <p className="text-sm opacity-80 mb-6">{offer.description}</p>

                    {/* CTA Button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-3 bg-white text-gray-900 rounded-full shadow-lg transition-all duration-300"
                    >
                      Claim Offer
                    </motion.button>
                  </div>

                  {/* Sparkle effects */}
                  <motion.div
                    className="absolute top-1/4 right-1/4 w-2 h-2 bg-white rounded-full"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.2,
                    }}
                  />
                  <motion.div
                    className="absolute bottom-1/3 left-1/4 w-1.5 h-1.5 bg-white rounded-full"
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.4, 1, 0.4],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.3 + 0.5,
                    }}
                  />
                </div>
              </motion.div>

              {/* Glow effect on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${offer.gradient} rounded-3xl blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 -z-10`}
              ></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
