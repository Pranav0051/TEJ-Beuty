import { motion } from "motion/react";
import Slider from "react-slick";
import { Star, BadgeCheck } from "lucide-react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Priya Sharma",
      image: "https://images.unsplash.com/photo-1710425804836-a1de39056b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHRlc3RpbW9uaWFsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcxMTQ1NDY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 5,
      review: "Korean glass skin treatment is amazing! My skin looks so bright and smooth. माझी त्वचा खरच चमकदार झाली आहे. 100% recommend!",
      treatment: "Glass Skin Treatment",
    },
    {
      name: "Sneha Patil",
      image: "https://images.unsplash.com/photo-1710196598595-7dcfd465bd77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbG93aW5nJTIwc2tpbiUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcxMTQ1NDYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 5,
      review: "Best clinic in Hadapsar! My acne scars are almost gone. Staff is very professional and caring. खूप छान सेवा मिळाली.",
      treatment: "Acne Scar Treatment",
    },
    {
      name: "Aishwarya Joshi",
      image: "https://images.unsplash.com/photo-1692899228578-e0d71683a01b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlkYWwlMjBtYWtldXAlMjBnbG93fGVufDF8fHx8MTc3MTE0NTQ2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 5,
      review: "Took bridal package before wedding. Everyone asked about my glowing skin! Thank you Tej Beauty! लग्नात सगळे माझी त्वचा बद्दल विचारत होते.",
      treatment: "Bridal Glow Package",
    },
    {
      name: "Neha Kulkarni",
      image: "https://images.unsplash.com/photo-1710425804836-a1de39056b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHRlc3RpbW9uaWFsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcxMTQ1NDY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 5,
      review: "IV glutathione sessions made my skin so much brighter! Worth every rupee. Highly recommended for skin brightening.",
      treatment: "IV Glutathione",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: false,
    dotsClass: "slick-dots !bottom-4",
  };

  return (
    <section id="testimonials" className="py-16 px-4 bg-gradient-to-b from-white to-pink-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl mb-4 text-[#1A1A1A]">
            What Our Clients Say
          </h2>
          <p className="text-gray-600">Real reviews from real people</p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <Slider {...settings}>
            {testimonials.map((testimonial, index) => (
              <div key={index} className="px-2">
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  testimonial,
}: {
  testimonial: {
    name: string;
    image: string;
    rating: number;
    review: string;
    treatment: string;
  };
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-pink-100"
    >
      {/* Profile section */}
      <div className="flex items-center gap-4 mb-6">
        <div className="relative">
          <div className="w-16 h-16 rounded-full overflow-hidden ring-2 ring-pink-200">
            <ImageWithFallback
              src={testimonial.image}
              alt={testimonial.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-1 -right-1 bg-[#FF4F8B] rounded-full p-1">
            <BadgeCheck className="w-4 h-4 text-white" />
          </div>
        </div>

        <div className="flex-1">
          <h4 className="text-lg text-[#1A1A1A] mb-1">{testimonial.name}</h4>

          {/* Animated rating stars */}
          <div className="flex gap-1 mb-1">
            {[...Array(testimonial.rating)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1, duration: 0.3 }}
              >
                <Star className="w-4 h-4 fill-[#FFB800] text-[#FFB800]" />
              </motion.div>
            ))}
          </div>

          <span className="text-xs text-gray-500">{testimonial.treatment}</span>
        </div>

        {/* Verified badge */}
        <div className="bg-green-50 text-green-700 text-xs px-3 py-1 rounded-full flex items-center gap-1">
          <BadgeCheck className="w-3 h-3" />
          Verified
        </div>
      </div>

      {/* Review text */}
      <div className="relative">
        <div className="absolute -top-2 -left-2 text-6xl text-pink-200 opacity-50 select-none">
          "
        </div>
        <p className="text-gray-700 leading-relaxed relative z-10 pl-4">
          {testimonial.review}
        </p>
      </div>
    </motion.div>
  );
}
