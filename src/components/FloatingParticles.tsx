import { motion } from "motion/react";
import { Heart, Sparkles, MessageCircle } from "lucide-react";

const particles = [
  { Icon: Heart, delay: 0, x: 20, duration: 8, color: "#FF5C8D" },
  { Icon: Sparkles, delay: 1, x: 80, duration: 10, color: "#8B3FFC" },
  { Icon: MessageCircle, delay: 2, x: 40, duration: 9, color: "#FF7A00" },
  { Icon: Heart, delay: 3, x: 60, duration: 7, color: "#FF4FA3" },
  { Icon: Sparkles, delay: 4, x: 15, duration: 11, color: "#FF5C8D" },
  { Icon: Heart, delay: 1.5, x: 70, duration: 8.5, color: "#8B3FFC" },
  { Icon: MessageCircle, delay: 2.5, x: 30, duration: 9.5, color: "#FF7A00" },
  { Icon: Sparkles, delay: 0.5, x: 90, duration: 10.5, color: "#FF4FA3" },
  { Icon: Heart, delay: 0.8, x: 50, duration: 9.2, color: "#FF5C8D" },
  { Icon: Sparkles, delay: 3.5, x: 10, duration: 8.8, color: "#8B3FFC" },
];

export function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle, i) => {
        const Icon = particle.Icon;
        return (
          <motion.div
            key={i}
            className="absolute"
            style={{ left: `${particle.x}%`, bottom: '-10%' }}
            initial={{ y: 0, opacity: 0 }}
            animate={{
              y: '-120vh',
              opacity: [0, 0.7, 0.7, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "linear",
            }}
          >
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: particle.delay,
              }}
            >
              <Icon 
                style={{ color: particle.color, filter: `drop-shadow(0 0 8px ${particle.color})` }}
                size={22}
                strokeWidth={1.8}
              />
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
