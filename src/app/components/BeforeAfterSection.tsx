import { useState } from "react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

import beforeImg from "../../assets/images/before.jpg";
import afterImg from "../../assets/images/after.png";

import image2 from "../../assets/images/image2.jpg";
import image3 from "../../assets/images/image3.jpg";

export function BeforeAfterSection() {
  const treatments = [
    {
      name: "Acne Treatment",
      // Using local real images provided by user
      before: beforeImg,
      after: afterImg,
      duration: "45 Days",
      // No filterType needed as these are real before/after images
    },
    {
      name: "Korean Glass Skin",
      // Assuming image2 is the target "Glass Skin" look. We simulate the dull "Before".
      before: image2,
      after: image2,
      duration: "25 Days",
      filterType: "glass-skin-reverse"
    },
    {
      name: "Pigmentation",
      // Assuming image3 is the problem "Pigmentation" look. We simulate the clear "After".
      before: image3,
      after: image3,
      duration: "30 Days",
      filterType: "pigmentation-reverse"
    },
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-white to-pink-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl mb-4 text-[#1A1A1A]">
            Real Results, Real People
          </h2>
          <p className="text-gray-600">Swipe to see transformations</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {treatments.map((treatment, index) => (
            <div key={index}>
              <BeforeAfterCard treatment={treatment} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BeforeAfterCard({ treatment }: { treatment: { name: string; before: string; after: string; duration: string; filterType?: string } }) {
  const [sliderPosition, setSliderPosition] = useState(50);

  // Define filters for simulation
  const getFilterStyle = (type: "before" | "after") => {
    if (type === "before") {
      // Transformations to make clean skin look "worse" (for Glass Skin / Pigmentation)
      switch (treatment.filterType) {
        case "glass-skin":
          return "brightness(0.9) contrast(0.9) blur(0.5px)";
        case "pigmentation":
          return "brightness(0.9) contrast(1.1) sepia(0.2)";
        case "acne-reverse":
          return "none"; // BEFORE is the raw acne image
        default:
          return "none";
      }
    } else {
      // Transformations to make bad skin look "better" (for Acne/Pigmentation Reverse)
      switch (treatment.filterType) {
        case "acne-reverse":
          // Smooth out the acne: Blur, Brighten, Lower Contrast
          return "brightness(1.05) contrast(0.9) blur(3px) saturate(0.9)";
        case "pigmentation-reverse":
          // Smooth out spots: Blur, Sepia tweak
          return "brightness(1.02) contrast(0.95) blur(1.5px) sepia(0.1)";
        default:
          return "none";
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="bg-white/70 backdrop-blur-md rounded-3xl p-6 shadow-xl"
    >
      <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-4 group select-none">

        {/* After Image (Background - visible on Right side) */}
        <div className="absolute inset-0">
          <ImageWithFallback
            src={treatment.after}
            alt="After treatment"
            className="w-full h-full object-cover"
            style={{ filter: getFilterStyle("after") }}
          />
          <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm text-[#FF4F8B] px-3 py-1 rounded-full text-sm z-10">
            After
          </div>
        </div>

        {/* Before Image (Foreground - visible on Left side - Clipped from right) */}
        <div
          className="absolute inset-0 z-10"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <ImageWithFallback
            src={treatment.before}
            alt="Before treatment"
            className="w-full h-full object-cover"
            style={{ filter: getFilterStyle("before") }}
          />
          <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
            Before
          </div>
        </div>

        {/* Slider Handle */}
        <div
          className="absolute inset-y-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.3)] cursor-ew-resize z-20 group-hover:bg-[#FF4F8B] transition-colors"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center cursor-ew-resize hover:scale-110 transition-transform">
            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-gray-400 group-hover:text-[#FF4F8B]">
              <path d="M15 6L9 12L15 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9 6L3 12L9 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hidden" />
              <path d="M21 12H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hidden" />
              <path d="M9 6L3 12L9 18" stroke="transparent" /> {/* Spacer */}
              <g transform="rotate(180 12 12)">
                <path d="M15 6L9 12L15 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </svg>
          </div>
        </div>

        {/* Interactive Input */}
        <input
          type="range"
          min="0"
          max="100"
          value={sliderPosition}
          onChange={(e) => setSliderPosition(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
          aria-label="Compare before and after"
        />
      </div>

      <div className="text-center">
        <h3 className="text-xl mb-2 text-[#1A1A1A]">{treatment.name}</h3>
        <span className="inline-block bg-gradient-to-r from-[#FF4F8B] to-[#FF6B9D] text-white px-4 py-1 rounded-full text-sm">
          Results in {treatment.duration}
        </span>
      </div>
    </motion.div>
  );
}
