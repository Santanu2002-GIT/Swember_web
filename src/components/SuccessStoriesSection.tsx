import { motion } from "motion/react";
import { Heart, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

const stories = [
  {
    id: 1,
    names: "Ananya & Rohan",
    image: "https://images.unsplash.com/photo-1610112839947-5664d10bab30?w=600",
    quote: "We matched over a meme, bonded over coffee, and the rest is magic! ✨",
    location: "Mumbai",
  },
  {
    id: 2,
    names: "Priya & Arjun",
    image: "https://images.unsplash.com/photo-1521151716396-b2497d1e4d33?w=600",
    quote: "Started with a game in Crazy Zone, ended with a love story! 💕",
    location: "Bangalore",
  },
  {
    id: 3,
    names: "Sneha & Vikram",
    image: "https://images.unsplash.com/photo-1606122017369-d782bbb78f32?w=600",
    quote: "Met at a Swember event, now planning our forever together! 💍",
    location: "Delhi",
  },
];

export function SuccessStoriesSection() {
  const [currentStory, setCurrentStory] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStory((prev) => (prev + 1) % stories.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f0b14] via-[#1a0520] to-[#0b0a0f]">
        {/* Floating hearts in background - more visible and animated */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${(i * 5) % 100}%`,
                bottom: '-5%',
              }}
              animate={{
                y: [0, -window.innerHeight - 100],
                opacity: [0, 0.4, 0.6, 0.4, 0],
                rotate: [0, 360],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 10 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.8,
                ease: "easeInOut",
              }}
            >
              <Heart 
                size={16 + (i % 3) * 8} 
                className="text-[#FF4FA3] fill-[#FF4FA3]"
                style={{ 
                  filter: 'drop-shadow(0 0 10px #FF4FA3)'
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="relative container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl lg:text-5xl mb-4 bg-gradient-to-r from-[#BB3FFC] via-[#FF5CBD] to-[#FF7A00] bg-clip-text text-transparent">
            We create magic, not just matches.
          </h2>
          <p className="text-xl text-gray-400">
            Real stories from real people 💕
          </p>
        </motion.div>

        {/* Carousel container */}
        <div className="max-w-5xl mx-auto">
          <div className="relative h-[500px]">
            {stories.map((story, index) => {
              const isActive = index === currentStory;
              const isPrev = index === (currentStory - 1 + stories.length) % stories.length;
              const isNext = index === (currentStory + 1) % stories.length;

              return (
                <motion.div
                  key={story.id}
                  className="absolute inset-0 flex items-center justify-center"
                  initial={false}
                  animate={{
                    scale: isActive ? 1 : 0.8,
                    opacity: isActive ? 1 : 0,
                    x: isActive ? 0 : isPrev ? -100 : isNext ? 100 : 0,
                    zIndex: isActive ? 10 : 0,
                  }}
                  transition={{ 
                    duration: 0.6,
                    ease: "easeInOut",
                  }}
                >
                  <div className="relative max-w-3xl w-full">
                    {/* Heart-shaped frame effect */}
                    <div className="relative">
                      {/* Sparkles around the card */}
                      {isActive && (
                        <>
                          {[...Array(12)].map((_, i) => (
                            <motion.div
                              key={i}
                              className="absolute"
                              style={{
                                left: `${50 + Math.cos((i * Math.PI * 2) / 12) * 55}%`,
                                top: `${50 + Math.sin((i * Math.PI * 2) / 12) * 45}%`,
                              }}
                              animate={{
                                scale: [0, 1, 0],
                                opacity: [0, 1, 0],
                                rotate: [0, 180, 360],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: i * 0.2,
                              }}
                            >
                              <Sparkles size={20} className="text-[#FF7A59]" />
                            </motion.div>
                          ))}
                        </>
                      )}

                      {/* Main card */}
                      <motion.div
                        className="relative bg-gradient-to-br from-[#1a1520] to-[#0f0b14] rounded-3xl overflow-hidden border border-[#FF4FA3]/20"
                        whileHover={{ 
                          scale: 1.02,
                          boxShadow: '0 20px 60px rgba(187, 63, 252, 0.4)',
                        }}
                        transition={{ duration: 0.3 }}
                        style={{
                          boxShadow: '0 10px 40px rgba(255, 92, 189, 0.3)',
                        }}
                      >
                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#BB3FFC]/10 via-[#FF5CBD]/10 to-[#FF7A00]/10" />

                        <div className="relative p-8 md:p-12">
                          {/* Image with heart shape overlay */}
                          <div className="relative mb-8 flex justify-center">
                            <div className="relative">
                              <motion.div
                                className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-[#FF4FA3]"
                                animate={{
                                  borderColor: ['#FF4FA3', '#FF7A59', '#7B61FF', '#FF4FA3'],
                                }}
                                transition={{ duration: 4, repeat: Infinity }}
                              >
                                <img
                                  src={story.image}
                                  alt={story.names}
                                  className="w-full h-full object-cover"
                                />
                              </motion.div>

                              {/* Floating hearts around image */}
                              {isActive && (
                                <>
                                  <motion.div
                                    className="absolute -top-4 -right-4"
                                    animate={{
                                      y: [0, -10, 0],
                                      rotate: [0, 10, 0],
                                    }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                  >
                                    <Heart className="text-[#FF4FA3] fill-[#FF4FA3]" size={32} />
                                  </motion.div>
                                  <motion.div
                                    className="absolute -bottom-4 -left-4"
                                    animate={{
                                      y: [0, -10, 0],
                                      rotate: [0, -10, 0],
                                    }}
                                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                                  >
                                    <Heart className="text-[#7B61FF] fill-[#7B61FF]" size={28} />
                                  </motion.div>
                                </>
                              )}
                            </div>
                          </div>

                          {/* Names */}
                          <h3 className="text-3xl text-center mb-4 bg-gradient-to-r from-[#FF7A59] to-[#FF4FA3] bg-clip-text text-transparent">
                            {story.names}
                          </h3>

                          {/* Quote */}
                          <blockquote className="text-xl text-center text-gray-300 mb-4 italic">
                            "{story.quote}"
                          </blockquote>

                          {/* Location */}
                          <p className="text-center text-[#7B61FF]">
                            {story.location}
                          </p>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Navigation dots */}
          <div className="flex justify-center gap-3 mt-8">
            {stories.map((_, index) => (
              <motion.button
                key={index}
                className="w-3 h-3 rounded-full relative"
                style={{
                  background: index === currentStory 
                    ? 'linear-gradient(135deg, #8B3FFC, #FF5C8D, #FF7A00)'
                    : '#ffffff20',
                }}
                onClick={() => setCurrentStory(index)}
                whileHover={{ scale: 1.3 }}
                whileTap={{ scale: 0.9 }}
                animate={{
                  scale: index === currentStory ? 1.3 : 1,
                }}
              >
                {index === currentStory && (
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: 'linear-gradient(135deg, #8B3FFC, #FF5C8D, #FF7A00)',
                      filter: 'blur(6px)',
                    }}
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </motion.button>
            ))}
          </div>

          {/* See More Stories CTA */}
          <motion.div
            className="text-center mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <motion.button
              className="px-8 py-3 rounded-full border-2 border-[#FF4FA3] text-white hover:bg-[#FF4FA3]/20 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              See More Stories
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
