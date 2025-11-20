import { motion } from "motion/react";
import { Image, Heart, Gamepad2 } from "lucide-react";
import { useState } from "react";

const features = [
  {
    id: 1,
    icon: Image,
    emoji: "🌀",
    title: "Explore Feed",
    description: "Discover stories, moments, and connections that inspire you",
    gradient: "from-[#8B3FFC] via-[#FF5C8D] to-[#FF7A00]",
    glowColor: "#FF5C8D",
  },
  {
    id: 2,
    icon: Heart,
    emoji: "💞",
    title: "Magic Match",
    description: "AI-powered matches that actually feel magical",
    gradient: "from-[#FF4FA3] via-[#FF5C8D] to-[#7B61FF]",
    glowColor: "#FF4FA3",
  },
  {
    id: 3,
    icon: Gamepad2,
    emoji: "🎮",
    title: "Crazy Zone",
    description: "Play games, break the ice, and vibe together",
    gradient: "from-[#7B61FF] via-[#8B3FFC] to-[#FF7A00]",
    glowColor: "#8B3FFC",
  },
];

export function FeatureCarousel() {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  return (
    <section 
      className="relative py-20 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #FFB6F9 0%, #C69EFF 50%, #FFFFFF 100%)',
        backdropFilter: 'blur(15px)',
      }}
    >
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(255, 182, 249, 0.3) 0%, rgba(198, 158, 255, 0.2) 50%, rgba(255, 255, 255, 0.1) 100%)',
          backdropFilter: 'blur(15px)',
        }}
      >
        {/* Animated orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-30"
          style={{ background: 'radial-gradient(circle, #FF7A59 0%, transparent 70%)' }}
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-30"
          style={{ background: 'radial-gradient(circle, #7B61FF 0%, transparent 70%)' }}
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 12, repeat: Infinity }}
        />
      </div>

      <div className="relative container mx-auto px-4">
        <motion.h2
          className="text-4xl lg:text-5xl text-center mb-4 bg-gradient-to-r from-[#8B3FFC] via-[#FF5C8D] to-[#FF7A00] bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Everything you need, all in one app
        </motion.h2>

        <motion.p
          className="text-center text-gray-700 mb-16 text-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Social, dating, and pure fun combined
        </motion.p>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isHovered = hoveredFeature === feature.id;

            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                onHoverStart={() => setHoveredFeature(feature.id)}
                onHoverEnd={() => setHoveredFeature(null)}
              >
                <motion.div
                  className="relative h-full bg-white/80 backdrop-blur-xl rounded-3xl p-8 border border-pink-200/50 overflow-hidden group cursor-pointer"
                  animate={{
                    rotateY: isHovered ? 5 : 0,
                    scale: isHovered ? 1.05 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                  style={{ 
                    transformStyle: 'preserve-3d',
                    boxShadow: '0 10px 40px rgba(255, 92, 141, 0.15)',
                  }}
                >
                  {/* Glowing gradient border on hover */}
                  <motion.div
                    className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${feature.gradient} opacity-0`}
                    animate={{ opacity: isHovered ? 0.2 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  {/* Outer glow effect */}
                  <motion.div
                    className="absolute -inset-1 rounded-3xl opacity-0"
                    style={{
                      background: `linear-gradient(135deg, ${feature.glowColor}, transparent)`,
                      filter: 'blur(20px)',
                    }}
                    animate={{ opacity: isHovered ? 0.6 : 0 }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Shine effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"
                    initial={{ x: '-100%', y: '-100%' }}
                    animate={{
                      x: isHovered ? '100%' : '-100%',
                      y: isHovered ? '100%' : '-100%',
                    }}
                    transition={{ duration: 0.6 }}
                  />

                  <div className="relative z-10">
                    {/* Icon with emoji */}
                    <motion.div
                      className="mb-6"
                      animate={{
                        y: isHovered ? -10 : 0,
                        rotate: isHovered ? [0, -10, 10, -10, 0] : 0,
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 relative`}>
                        <Icon className="text-white" size={32} />
                        
                        {/* Floating emoji */}
                        <motion.div
                          className="absolute -top-2 -right-2 text-3xl"
                          animate={{
                            y: isHovered ? [-5, -10, -5] : 0,
                            rotate: isHovered ? [0, 10, 0] : 0,
                          }}
                          transition={{ duration: 0.6, repeat: isHovered ? Infinity : 0 }}
                        >
                          {feature.emoji}
                        </motion.div>
                      </div>
                    </motion.div>

                    <h3 className="text-2xl mb-3 text-gray-900">
                      {feature.title}
                    </h3>

                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>

                    {/* Decorative particles */}
                    {isHovered && (
                      <div className="absolute inset-0 pointer-events-none">
                        {[...Array(6)].map((_, i) => (
                          <motion.div
                            key={i}
                            className={`absolute w-1 h-1 rounded-full bg-gradient-to-r ${feature.gradient}`}
                            style={{
                              left: `${20 + i * 15}%`,
                              top: `${30 + (i % 3) * 20}%`,
                            }}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{
                              opacity: [0, 1, 0],
                              scale: [0, 1.5, 0],
                              y: [0, -20, -40],
                            }}
                            transition={{
                              duration: 1,
                              delay: i * 0.1,
                              repeat: Infinity,
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
