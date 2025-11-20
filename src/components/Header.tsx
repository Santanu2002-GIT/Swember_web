import { motion, useScroll, useTransform } from "motion/react";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import swember_name_logo from '../assets/swember_name_logo.png'
import birdLogo from 'figma:asset/ff5f4fcdfbc0385da51a1bfdcf79049000858c72.png';

const navLinks = ["Home", "Explore", "Events", "About Us", "Support"];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLoginOptions, setShowLoginOptions] = useState(false);
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
    return () => unsubscribe();
  }, [scrollY]);

  const headerHeight = useTransform(scrollY, [0, 100], [64, 52]);
  const backdropBlur = useTransform(scrollY, [0, 100], [14, 20]);

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05))',
        backdropFilter: `blur(${isScrolled ? '20px' : '14px'})`,
        WebkitBackdropFilter: `blur(${isScrolled ? '20px' : '14px'})`,
        boxShadow: '0 4px 30px rgba(255, 92, 189, 0.2)',
        border: '1px solid rgba(255, 255, 255, 0.25)',
        borderTop: 'none',
        borderLeft: 'none',
        borderRight: 'none',
        borderBottomLeftRadius: '16px',
        borderBottomRightRadius: '16px',
        height: isScrolled ? '52px' : '64px',
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, type: 'spring', damping: 20 }}
    >
      {/* Gradient accent line at bottom */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px]"
        style={{
          background: 'linear-gradient(90deg, #FF7A00, #FF5CBD, #BB3FFC)',
        }}
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      <div className="container mx-auto px-4 h-full">
        <div className="flex items-center justify-between h-full">
          {/* Logo with glowing halo */}
          <motion.div
            className="flex items-center gap-2 relative"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            {/* Pulsing glow behind logo */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(255, 92, 189, 0.4) 0%, transparent 70%)',
                filter: 'blur(15px)',
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <img src={birdLogo} alt="Swember Bird" className="h-10 relative z-10" />
            <img src={swember_name_logo} alt="Swember" className="h-6 relative z-10" />
          </motion.div>

          {/* Desktop Navigation - Centered */}
          <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {navLinks.map((link) => (
              <motion.a
                key={link}
                href={`#${link.toLowerCase().replace(" ", "-")}`}
                className="relative group"
                style={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  letterSpacing: '0.5px',
                }}
                whileHover={{ 
                  y: -2,
                  color: 'rgba(255, 255, 255, 1)',
                }}
                transition={{ duration: 0.2 }}
              >
                {link}
                {/* Neon glow on hover */}
                <motion.div
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#FF7A00] via-[#FF5CBD] to-[#BB3FFC]"
                  initial={{ scaleX: 0, opacity: 0 }}
                  whileHover={{ 
                    scaleX: 1, 
                    opacity: 1,
                  }}
                  transition={{ duration: 0.3 }}
                  style={{
                    filter: 'drop-shadow(0 0 8px rgba(255, 92, 189, 0.8))',
                  }}
                />
              </motion.a>
            ))}

            {/* Login Button - Gradient Pill */}
            <div className="relative">
              <motion.button
                onClick={() => setShowLoginOptions(!showLoginOptions)}
                className="px-8 py-2.5 rounded-full text-white relative overflow-hidden"
                style={{
                  background: 'linear-gradient(90deg, #FF7A00, #FF5CBD, #BB3FFC)',
                  backgroundSize: '200% 100%',
                }}
                whileHover={{ 
                  scale: 1.05,
                  backgroundPosition: '100% 0',
                }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: [
                    '0 0 15px rgba(255, 92, 189, 0.0)',
                    '0 0 15px rgba(255, 92, 189, 0.6)',
                    '0 0 15px rgba(255, 92, 189, 0.0)',
                  ],
                }}
                transition={{
                  boxShadow: { duration: 2, repeat: Infinity },
                  backgroundPosition: { duration: 0.3 },
                }}
              >
                <span className="relative z-10">Login</span>
              </motion.button>

              {/* Login Options Dropdown */}
              {showLoginOptions && (
                <motion.div
                  className="absolute top-full mt-2 right-0 rounded-2xl overflow-hidden"
                  style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                  }}
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="p-2 min-w-[200px]">
                    <motion.button
                      className="w-full px-4 py-3 rounded-xl flex items-center gap-3 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 transition-all group"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                      </div>
                      <span className="text-gray-700 group-hover:text-blue-600">Login with Google</span>
                    </motion.button>

                    <motion.button
                      className="w-full px-4 py-3 rounded-xl flex items-center gap-3 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-100 transition-all group"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="w-8 h-8 bg-[#1877F2] rounded-lg flex items-center justify-center">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                      </div>
                      <span className="text-gray-700 group-hover:text-[#1877F2]">Login with Facebook</span>
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          className="lg:hidden absolute top-full left-0 right-0"
          style={{
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05))',
            backdropFilter: 'blur(14px)',
            borderTop: '1px solid rgba(255, 92, 141, 0.2)',
            borderBottomLeftRadius: '16px',
            borderBottomRightRadius: '16px',
          }}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="container mx-auto px-4 py-6 space-y-4">
            {navLinks.map((link, index) => (
              <motion.a
                key={link}
                href={`#${link.toLowerCase().replace(" ", "-")}`}
                className="block text-white/80 hover:text-white transition-colors py-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setIsMenuOpen(false)}
              >
                {link}
              </motion.a>
            ))}

            <div className="pt-4 space-y-3">
              <motion.button
                className="w-full px-4 py-3 rounded-xl flex items-center gap-3 text-white"
                style={{
                  background: 'rgba(66, 133, 244, 0.2)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(66, 133, 244, 0.3)',
                }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                </div>
                <span>Login with Google</span>
              </motion.button>

              <motion.button
                className="w-full px-4 py-3 rounded-xl flex items-center gap-3 text-white"
                style={{
                  background: 'rgba(24, 119, 242, 0.2)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(24, 119, 242, 0.3)',
                }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="w-8 h-8 bg-[#1877F2] rounded-lg flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </div>
                <span>Login with Facebook</span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
