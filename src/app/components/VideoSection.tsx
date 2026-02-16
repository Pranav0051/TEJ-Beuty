import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, X, Heart } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function VideoSection() {
  const [selectedVideo, setSelectedVideo] = useState<number | null>(null);
  const [liked, setLiked] = useState<{ [key: number]: boolean }>({});

  const videos = [
    {
      thumbnail: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHRyZWF0bWVudCUyMGZhY2V8ZW58MXx8fHwxNzcxMTQ1NDYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Glass Skin Process",
      duration: "0:45",
    },
    {
      thumbnail: "https://images.unsplash.com/photo-1672794776762-18dddc72982e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjB0cmVhdG1lbnQlMjBwaWdtZW50YXRpb258ZW58MXx8fHwxNzcxMTQ1NDYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Client Testimonial",
      duration: "1:20",
    },
    {
      thumbnail: "https://images.unsplash.com/photo-1551601651-bc60f254d532?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBjbGluaWMlMjB0cmVhdG1lbnQlMjByb29tfGVufDF8fHx8MTc3MTE0NTQ2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      title: "Clinic Tour",
      duration: "0:30",
    },
  ];

  const handleLike = (index: number) => {
    setLiked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl mb-4 text-[#1A1A1A]">
            See Our Work in Action
          </h2>
          <p className="text-gray-600">Real treatments, real results</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {videos.map((video, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="relative aspect-[9/16] rounded-3xl overflow-hidden shadow-xl cursor-pointer group"
              onClick={() => setSelectedVideo(index)}
            >
              <ImageWithFallback
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover"
              />
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20"></div>

              {/* Play button */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg group-hover:bg-white transition-colors duration-300">
                  <Play className="w-8 h-8 text-[#FF4F8B] ml-1" fill="currentColor" />
                </div>
              </motion.div>

              {/* Video info */}
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <p className="text-sm mb-1">{video.title}</p>
                <span className="text-xs bg-black/40 backdrop-blur-sm px-2 py-1 rounded-full">
                  {video.duration}
                </span>
              </div>

              {/* Like button */}
              <motion.button
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleLike(index);
                }}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
              >
                <AnimatePresence mode="wait">
                  {liked[index] ? (
                    <motion.div
                      key="liked"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                    >
                      <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="unliked"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                    >
                      <Heart className="w-5 h-5 text-white" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Floating hearts animation */}
              <AnimatePresence>
                {liked[index] && (
                  <>
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 1, y: 0, x: 0, scale: 0 }}
                        animate={{
                          opacity: 0,
                          y: -100,
                          x: (Math.random() - 0.5) * 50,
                          scale: 1,
                        }}
                        exit={{ opacity: 0 }}
                        transition={{
                          duration: 1.5,
                          delay: i * 0.1,
                          ease: "easeOut",
                        }}
                        className="absolute top-1/2 right-1/2 pointer-events-none"
                      >
                        <Heart className="w-6 h-6 text-red-500 fill-red-500" />
                      </motion.div>
                    ))}
                  </>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Full screen modal */}
        <AnimatePresence>
          {selectedVideo !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedVideo(null)}
            >
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="absolute top-4 right-4 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white"
                onClick={() => setSelectedVideo(null)}
              >
                <X className="w-6 h-6" />
              </motion.button>

              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="max-w-2xl w-full aspect-[9/16] bg-gray-900 rounded-3xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <ImageWithFallback
                  src={videos[selectedVideo].thumbnail}
                  alt={videos[selectedVideo].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white text-center">
                    <Play className="w-20 h-20 mx-auto mb-4 opacity-80" />
                    <p className="text-sm opacity-70">Video playback simulated</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
