import { motion } from "motion/react";
import { Gamepad2, Dices, Trophy, Zap } from "lucide-react";

const games = [
  { icon: Gamepad2, name: "Quick Quiz", color: "#FF7A59" },
  { icon: Dices, name: "Truth or Dare", color: "#FF4FA3" },
  { icon: Trophy, name: "Challenge Arena", color: "#7B61FF" },
  { icon: Zap, name: "Speed Match", color: "#FF7A59" },
];

export function CrazyZoneSection() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Neon arcade background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f0b14] via-[#1a0a2e] to-[#0f0b14]">
        {/* Animated waves */}
        <motion.div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 50 Q 25 25, 50 50 T 100 50' fill='none' stroke='%23FF7A59' stroke-width='2'/%3E%3C/svg%3E")`,
            backgroundSize: '200px 100px',
          }}
          animate={{
            backgroundPosition: ['0% 0%', '100% 0%'],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(#7B61FF 1px, transparent 1px), linear-gradient(90deg, #7B61FF 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Background image */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1700085664050-43cea0e1c3fd?w=1600)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="relative container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2
            className="text-5xl lg:text-6xl mb-6 bg-gradient-to-r from-[#FF7A59] via-[#FF4FA3] to-[#7B61FF] bg-clip-text text-transparent"
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            Welcome to the Crazy Zone
          </motion.h2>

          {/* Scrolling ticker */}
          <div className="overflow-hidden bg-gradient-to-r from-transparent via-[#7B61FF]/20 to-transparent py-4 mb-8">
            <motion.div
              className="flex gap-8 whitespace-nowrap text-2xl"
              animate={{
                x: [0, -1000],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {[...Array(3)].map((_, i) => (
                <span key={i} className="text-[#FF4FA3]">
                  🎮 Laugh. Play. Match. Repeat. 🎮
                </span>
              ))}
            </motion.div>
          </div>

          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Break the ice with fun games and crazy challenges. 
            Because serious dating is overrated! 😜
          </p>
        </motion.div>

        {/* Game cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {games.map((game, index) => {
            const Icon = game.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <motion.div
                  className="relative group cursor-pointer"
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="relative bg-gradient-to-br from-[#1a1520] to-[#0f0b14] rounded-2xl p-6 border border-white/10 overflow-hidden">
                    {/* Neon glow effect */}
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background: `radial-gradient(circle at 50% 50%, ${game.color}40 0%, transparent 70%)`,
                      }}
                    />

                    {/* Icon */}
                    <motion.div
                      className="relative z-10 mb-4 flex justify-center"
                      animate={{
                        y: [0, -8, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.2,
                      }}
                    >
                      <motion.div
                        className="w-16 h-16 rounded-xl flex items-center justify-center relative"
                        style={{
                          background: `linear-gradient(135deg, ${game.color}, ${game.color}80)`,
                          boxShadow: `0 10px 30px ${game.color}40`,
                        }}
                        animate={{
                          boxShadow: [
                            `0 10px 30px ${game.color}40`,
                            `0 10px 50px ${game.color}80`,
                            `0 10px 30px ${game.color}40`,
                          ],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Icon className="text-white" size={32} />
                        {/* Outer glow ring */}
                        <motion.div
                          className="absolute inset-0 rounded-xl"
                          style={{
                            border: `2px solid ${game.color}`,
                            filter: 'blur(4px)',
                          }}
                          animate={{
                            scale: [1, 1.3, 1],
                            opacity: [0.5, 0, 0.5],
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </motion.div>
                    </motion.div>

                    {/* Game name */}
                    <p className="relative z-10 text-center text-white">
                      {game.name}
                    </p>

                    {/* Sparkles on hover */}
                    <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                      {[...Array(4)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-1 h-1 rounded-full"
                          style={{
                            background: game.color,
                            left: `${25 + i * 20}%`,
                            top: `${20 + (i % 2) * 40}%`,
                          }}
                          animate={{
                            scale: [0, 1, 0],
                            opacity: [0, 1, 0],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            delay: i * 0.3,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Floating emojis */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {['🎮', '❤️', '🔥', '😜', '🎯', '🎲', '🏆', '⚡', '🎪', '💥'].map((emoji, i) => (
            <motion.div
              key={i}
              className="absolute text-4xl"
              style={{
                left: `${5 + i * 10}%`,
                top: `${15 + (i % 4) * 25}%`,
                filter: 'drop-shadow(0 0 10px rgba(255, 92, 141, 0.6))',
              }}
              animate={{
                y: [0, -40, 0],
                x: [0, Math.sin(i) * 20, 0],
                rotate: [0, 15, -15, 0],
                opacity: [0.2, 0.5, 0.2],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 5 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.3,
                ease: "easeInOut",
              }}
            >
              {emoji}
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <motion.button
            className="px-10 py-4 rounded-full text-white shadow-2xl relative overflow-hidden group"
            style={{
              background: 'linear-gradient(135deg, #8B3FFC 0%, #FF5C8D 50%, #FF7A00 100%)',
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                '0 0 30px rgba(255, 92, 141, 0.4)',
                '0 0 50px rgba(139, 63, 252, 0.6)',
                '0 0 30px rgba(255, 122, 0, 0.4)',
                '0 0 50px rgba(255, 92, 141, 0.6)',
              ],
              y: [0, -3, 0],
            }}
            transition={{
              boxShadow: { duration: 3, repeat: Infinity },
              y: { duration: 2, repeat: Infinity },
            }}
          >
            <span className="relative z-10">Enter the Crazy Zone 🎮</span>
            <motion.div
              className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20"
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
