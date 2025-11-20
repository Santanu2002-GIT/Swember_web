import { motion } from "motion/react";
import { Heart, Sparkles, Users, Zap } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "AI-Powered Matches",
    description: "Discover people who vibe with your energy",
    color: "#FF5C8D",
  },
  {
    icon: Sparkles,
    title: "Playful Games",
    description: "Break the ice with fun interactions",
    color: "#8B3FFC",
  },
  {
    icon: Users,
    title: "Curated Events",
    description: "Meet amazing people at weekly events",
    color: "#FF7A00",
  },
  {
    icon: Zap,
    title: "Dynamic Feed",
    description: "Share moments that matter to you",
    color: "#FF4FA3",
  },
];

export function AboutSection() {
  return (
    <section 
      id="about-us" 
      className="relative py-24 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FFF4FC 0%, #FFE9FB 100%)',
      }}
    >
      <div className="container mx-auto px-4">
        <motion.div
          className="max-w-4xl mx-auto text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2
            className="text-5xl lg:text-6xl mb-6 bg-gradient-to-r from-[#FF7A59] via-[#FF4FA3] to-[#7B61FF] bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            About Swember 💖
          </motion.h2>

          <motion.p
            className="text-xl leading-relaxed text-gray-700 mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Swember isn't just another dating app — it's where genuine connections spark magic. 
            Our AI-powered platform helps you discover people who vibe with your energy. From playful 
            games and dynamic feeds to curated weekly events, Swember blends technology, fun, and 
            emotion to make dating feel truly human again.
          </motion.p>

          <motion.div
            className="inline-block px-8 py-4 rounded-3xl"
            style={{
              background: 'linear-gradient(135deg, rgba(139, 63, 252, 0.1), rgba(255, 92, 141, 0.1), rgba(255, 122, 0, 0.1))',
              border: '2px solid rgba(255, 92, 141, 0.2)',
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
          >
            <p className="text-2xl bg-gradient-to-r from-[#8B3FFC] via-[#FF5C8D] to-[#FF7A00] bg-clip-text text-transparent">
              We create moments, not just matches.
            </p>
          </motion.div>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <motion.div
                  className="relative bg-white rounded-3xl p-6 h-full"
                  style={{
                    boxShadow: '0 10px 30px rgba(255, 92, 141, 0.1)',
                  }}
                  whileHover={{
                    y: -8,
                    boxShadow: `0 20px 50px ${feature.color}40`,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Icon */}
                  <motion.div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                    style={{
                      background: `linear-gradient(135deg, ${feature.color}, ${feature.color}cc)`,
                    }}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className="text-white" size={32} />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-xl mb-2 text-gray-900">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Hover glow effect */}
                  <motion.div
                    className="absolute inset-0 rounded-3xl pointer-events-none"
                    style={{
                      background: `linear-gradient(135deg, ${feature.color}10, transparent)`,
                      opacity: 0,
                    }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Decorative floating hearts */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${10 + i * 12}%`,
                top: `${20 + (i % 3) * 30}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.2, 0.5, 0.2],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            >
              <Heart
                size={12 + (i % 3) * 4}
                className={i % 3 === 0 ? "text-[#FF5C8D]" : i % 3 === 1 ? "text-[#8B3FFC]" : "text-[#FF7A00]"}
                style={{ opacity: 0.3 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
