import { motion, useScroll } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsVisible(latest > 500);
    });
  }, [scrollY]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.button
      className="fixed bottom-8 right-8 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl"
      style={{
        background: 'linear-gradient(135deg, #8B3FFC 0%, #FF5C8D 50%, #FF7A00 100%)',
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: isVisible ? 1 : 0,
        scale: isVisible ? 1 : 0,
        boxShadow: isVisible
          ? [
              '0 0 20px rgba(255, 92, 141, 0.4)',
              '0 0 40px rgba(139, 63, 252, 0.6)',
              '0 0 20px rgba(255, 122, 0, 0.4)',
            ]
          : '0 0 0px rgba(0, 0, 0, 0)',
      }}
      transition={{
        opacity: { duration: 0.3 },
        scale: { duration: 0.3 },
        boxShadow: { duration: 2, repeat: Infinity },
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={scrollToTop}
    >
      <ArrowUp className="text-white" size={24} />
    </motion.button>
  );
}
