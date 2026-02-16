import { motion } from "motion/react";
import { CheckCircle2, Shield, Image, Sparkles } from "lucide-react";
import { AnimatedCounter } from "./AnimatedCounter";

export function TrustStrip() {
  const badges = [
    { icon: CheckCircle2, text: "Happy Clients", showCounter: true },
    { icon: Shield, text: "Dermat Approved", showCounter: false },
    { icon: Image, text: "Real Before/After", showCounter: false },
    { icon: Sparkles, text: "Free Skin Analysis", showCounter: false },
  ];

  return (
    <section className="bg-white/80 backdrop-blur-md py-6 px-4 shadow-sm border-y border-pink-100">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {badges.map((badge, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row items-center justify-center gap-2 text-center md:text-left"
            >
              <badge.icon className="w-5 h-5 text-[#FF4F8B] flex-shrink-0" />
              <span className="text-xs md:text-sm text-gray-700">
                {badge.showCounter ? (
                  <>
                    <AnimatedCounter to={3000} suffix="+ " />
                    {badge.text}
                  </>
                ) : (
                  badge.text
                )}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
