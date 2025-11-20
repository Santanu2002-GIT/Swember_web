import { motion } from "motion/react";
import { Instagram, Twitter, Youtube, Mail, Heart } from "lucide-react";
import swemberBird from "figma:asset/ff5f4fcdfbc0385da51a1bfdcf79049000858c72.png";

const socialLinks = [
  { icon: Instagram, href: "#", color: "#FF4FA3" },
  { icon: Twitter, href: "#", color: "#7B61FF" },
  { icon: Youtube, href: "#", color: "#FF7A59" },
  { icon: Mail, href: "#", color: "#FF4FA3" },
];

const footerLinks = {
  Product: ["Features", "Download", "Pricing", "Events"],
  Company: ["About", "Blog", "Careers", "Press Kit"],
  Resources: ["Help Center", "Safety", "Community", "Guidelines"],
  Legal: ["Privacy", "Terms", "Cookies", "Licenses"],
};

export function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-[#0f0b14] to-[#0b0a0f] pt-20 pb-8 overflow-hidden">
      {/* Glowing gradient border at top */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, #8B3FFC, #FF5C8D, #FF7A00, transparent)',
        }}
        animate={{
          opacity: [0.5, 1, 0.5],
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{ 
          opacity: { duration: 3, repeat: Infinity },
          backgroundPosition: { duration: 8, repeat: Infinity },
        }}
      />

      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full blur-3xl opacity-10"
          style={{ background: 'radial-gradient(circle, #FF7A59 0%, transparent 70%)' }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full blur-3xl opacity-10"
          style={{ background: 'radial-gradient(circle, #7B61FF 0%, transparent 70%)' }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="relative container mx-auto px-4">
        {/* Hindi tagline */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="flex items-center justify-center gap-3 mb-4"
            animate={{
              textShadow: [
                '0 0 10px rgba(255, 122, 89, 0.5)',
                '0 0 20px rgba(255, 79, 163, 0.5)',
                '0 0 10px rgba(123, 97, 255, 0.5)',
                '0 0 20px rgba(255, 122, 89, 0.5)',
              ],
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Heart className="text-[#FF4FA3]" size={24} />
            <p className="text-xl lg:text-2xl bg-gradient-to-r from-[#FF7A59] via-[#FF4FA3] to-[#7B61FF] bg-clip-text text-transparent">
              यहीं नहीं, यहीं से शुरू होती है आपकी कहानी — यहाँ होता है जादू।
            </p>
            <Heart className="text-[#FF4FA3]" size={24} />
          </motion.div>
        </motion.div>

        {/* Main footer content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand section */}
          <div className="lg:col-span-2">
            <motion.div
              className="mb-4"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <img src={swemberBird} alt="Swember" className="h-12" />
            </motion.div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Creating magical connections, one match at a time. Join the revolution in social dating.
            </p>

            {/* Social links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:border-white/30 transition-colors"
                    whileHover={{ 
                      scale: 1.1,
                      backgroundColor: `${social.color}20`,
                      borderColor: social.color,
                    }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Icon size={20} className="text-gray-400" style={{ color: social.color }} />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Links sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      className="text-gray-400 hover:text-white transition-colors inline-block"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2025 Swember. All rights reserved. Made with{" "}
              <motion.span
                className="inline-block text-[#FF4FA3]"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                ❤️
              </motion.span>
              {" "}in India
            </p>

            <div className="flex gap-6 text-sm">
              <motion.a
                href="#"
                className="text-gray-500 hover:text-white transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                Privacy Policy
              </motion.a>
              <motion.a
                href="#"
                className="text-gray-500 hover:text-white transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                Terms of Service
              </motion.a>
              <motion.a
                href="#"
                className="text-gray-500 hover:text-white transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                Cookie Policy
              </motion.a>
            </div>
          </div>
        </div>
      </div>

      {/* Floating sparkles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${(i * 12) % 100}%`,
              top: `${(i * 17) % 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>
    </footer>
  );
}
