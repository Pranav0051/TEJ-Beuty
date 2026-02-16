import { motion } from "motion/react";
import { Search, ClipboardList, Sparkles, HeartHandshake, PartyPopper } from "lucide-react";

export function HowItWorksSection() {
  const steps = [
    {
      icon: Search,
      title: "Skin Analysis",
      description: "Free detailed analysis of your skin type and concerns",
    },
    {
      icon: ClipboardList,
      title: "Custom Plan",
      description: "Personalized treatment plan designed just for you",
    },
    {
      icon: Sparkles,
      title: "Treatment Session",
      description: "Comfortable, safe procedures by certified professionals",
    },
    {
      icon: HeartHandshake,
      title: "Post Care Support",
      description: "24/7 guidance and follow-up for best results",
    },
    {
      icon: PartyPopper,
      title: "Glow Reveal",
      description: "Watch your skin transform with visible results",
    },
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-pink-50 to-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl mb-4 text-[#1A1A1A]">
            How It Works
          </h2>
          <p className="text-gray-600">Your journey to flawless skin in 5 simple steps</p>
        </motion.div>

        <div className="max-w-md mx-auto relative">
          {/* Vertical line for mobile */}
          <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-gradient-to-b from-[#FF4F8B] to-[#FF6B9D] hidden md:block"></div>

          <div className="space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="flex items-start gap-4">
                  {/* Icon circle */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.15 + 0.2 }}
                    viewport={{ once: true }}
                    className="relative z-10 w-12 h-12 rounded-full bg-gradient-to-br from-[#FF4F8B] to-[#FF6B9D] flex items-center justify-center shadow-lg shadow-pink-300/50 flex-shrink-0"
                  >
                    <step.icon className="w-6 h-6 text-white" />
                  </motion.div>

                  {/* Content card */}
                  <motion.div
                    whileHover={{ scale: 1.03, x: 5 }}
                    className="flex-1 bg-white/80 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-pink-100"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg text-[#1A1A1A]">{step.title}</h3>
                      <span className="text-sm text-[#FF4F8B]">Step {index + 1}</span>
                    </div>
                    <p className="text-sm text-gray-600">{step.description}</p>
                  </motion.div>
                </div>

                {/* Animated connector for mobile */}
                {index < steps.length - 1 && (
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: "32px" }}
                    transition={{ duration: 0.4, delay: index * 0.15 + 0.3 }}
                    viewport={{ once: true }}
                    className="w-0.5 bg-gradient-to-b from-[#FF4F8B] to-[#FF6B9D] ml-6 md:hidden"
                  ></motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(255, 79, 139, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-[#FF4F8B] to-[#FF6B9D] text-white rounded-full shadow-lg shadow-pink-300/50 transition-all duration-300"
          >
            Start Your Journey Today
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
