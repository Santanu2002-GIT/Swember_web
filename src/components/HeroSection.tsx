import { motion } from "motion/react";
import { Play, Sparkles } from "lucide-react";
import { FloatingParticles } from "./FloatingParticles";
import { useState } from "react";
import swember_name_logo from "../assets/swember_name_logo.png"
import swemberAppHomepage from "figma:asset/9248f143f61f8dada01c41ecc1c62b9f276cd1bd.png";

export function HeroSection() {
  const [logoHovered, setLogoHovered] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated gradient background with color shifting */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f0b14] via-[#0b0a0f] to-[#0f0b14]">
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #8B3FFC 0%, #FF5C8D 50%, #FF7A00 100%)',
            opacity: 0.15,
          }}
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            background: 'radial-gradient(circle at 30% 50%, #7B61FF 0%, transparent 50%)',
          }}
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 100, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            background: 'radial-gradient(circle at 70% 50%, #FF4FA3 0%, transparent 50%)',
          }}
          animate={{
            scale: [1.3, 1, 1.3],
            x: [0, -100, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <FloatingParticles />

      <div className="relative z-10 container mx-auto px-4 py-20 flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Left content */}
        <motion.div
          className="flex-1 text-center lg:text-left max-w-2xl"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Logo with easter egg */}
          <motion.div
            className="mb-8 inline-block relative"
            onHoverStart={() => setLogoHovered(true)}
            onHoverEnd={() => setLogoHovered(false)}
          >
            <img src={swember_name_logo} alt="Swember" className="h-16 lg:h-20" />
            
            {/* Spark particles on hover */}
            {logoHovered && (
              <>
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute top-1/2 left-1/2"
                    initial={{ x: 0, y: 0, opacity: 1 }}
                    animate={{
                      x: Math.cos((i * Math.PI * 2) / 8) * 60,
                      y: Math.sin((i * Math.PI * 2) / 8) * 60,
                      opacity: 0,
                    }}
                    transition={{ duration: 0.6 }}
                  >
                    <Sparkles className="text-[#FF7A59]" size={16} />
                  </motion.div>
                ))}
              </>
            )}
          </motion.div>

          <motion.h1
            className="text-5xl lg:text-7xl mb-6 bg-gradient-to-r from-[#FF7A59] via-[#FF4FA3] to-[#7B61FF] bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            We create magic,
            <br />
            not just matches.
          </motion.h1>

          <motion.p
            className="text-xl lg:text-2xl mb-8 text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Yahaan matches nahin, magic hota hai ✨ — Explore a living feed, play games, and meet at curated weekly events.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <motion.button
              className="px-8 py-4 rounded-full text-white shadow-lg relative overflow-hidden group"
              style={{
                background: 'linear-gradient(135deg, #8B3FFC 0%, #FF5C8D 50%, #FF7A00 100%)',
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: [
                  '0 0 20px rgba(255, 92, 141, 0.3)',
                  '0 0 40px rgba(255, 92, 141, 0.6)',
                  '0 0 20px rgba(255, 92, 141, 0.3)',
                ],
              }}
              transition={{
                boxShadow: { duration: 2, repeat: Infinity },
              }}
            >
              <span className="relative z-10">Join Swember</span>
              <motion.div
                className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20"
                transition={{ duration: 0.3 }}
              />
              <motion.div
                className="absolute inset-0"
                style={{
                  background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
                }}
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 2, opacity: [0, 1, 0] }}
                transition={{ duration: 0.6 }}
              />
            </motion.button>

            <motion.button
              className="px-8 py-4 rounded-full border-2 border-white/30 text-white hover:border-white/60 transition-colors flex items-center justify-center gap-2 relative group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Play size={20} fill="white" className="relative z-10" />
              <span className="relative z-10">Watch Demo</span>
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#7B61FF]/20 to-[#FF4FA3]/20 opacity-0 group-hover:opacity-100"
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right - Phone mockup */}
        <motion.div
          className="flex-1 max-w-md"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="relative">
            {/* Phone frame */}
            <motion.div
              className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-[3rem] p-4"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.25), 0 0 30px rgba(255, 92, 189, 0.3)',
              }}
            >
              <div className="bg-[#0f0b14] rounded-[2.5rem] overflow-hidden aspect-[9/19] relative">
                {/* Real Swember App Homepage */}
                <img 
                  src={swemberAppHomepage} 
                  alt="Swember App Homepage" 
                  className="w-full h-full object-cover"
                  style={{
                    borderRadius: '24px',
                  }}
                />
                
                {/* Glass reflection overlay */}
                <div 
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.25) 0%, transparent 40%)',
                    borderRadius: '24px',
                  }}
                />
              </div>

              {/* Floating chat bubbles */}
              <motion.div
                className="absolute -right-4 top-1/4 bg-[#FF4FA3] p-3 rounded-2xl rounded-br-none shadow-lg"
                animate={{ x: [0, 5, 0], y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="w-8 h-2 bg-white/30 rounded"></div>
              </motion.div>

              <motion.div
                className="absolute -left-4 top-2/3 bg-[#7B61FF] p-3 rounded-2xl rounded-bl-none shadow-lg"
                animate={{ x: [0, -5, 0], y: [0, 5, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              >
                <div className="w-6 h-2 bg-white/30 rounded mb-1"></div>
                <div className="w-10 h-2 bg-white/30 rounded"></div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
