import { motion } from "motion/react";
import { HelpCircle, Shield, MessageCircle, Mail, Send } from "lucide-react";
import { useState } from "react";

const helpOptions = [
  {
    icon: HelpCircle,
    title: "FAQ",
    description: "Quick answers to common questions",
    color: "#FF7A59",
  },
  {
    icon: Shield,
    title: "Safety",
    description: "Your safety is our priority",
    color: "#7B61FF",
  },
  {
    icon: MessageCircle,
    title: "Support",
    description: "We're here to help 24/7",
    color: "#FF4FA3",
  },
];

export function HelpSection() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  return (
    <section className="relative py-20 overflow-hidden bg-white">

      <div className="relative container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl lg:text-5xl mb-4 bg-gradient-to-r from-[#8B3FFC] via-[#FF5C8D] to-[#FF7A00] bg-clip-text text-transparent">
            Need help? We got you! 💬
          </h2>
          <p className="text-xl text-gray-700">
            Our team is always ready to assist
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left - Help options */}
            <div className="space-y-6">
              {helpOptions.map((option, index) => {
                const Icon = option.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                  >
                    <motion.div
                      className="group relative bg-white rounded-3xl p-6 border border-pink-100 cursor-pointer"
                      whileHover={{ scale: 1.02, x: 10 }}
                      transition={{ duration: 0.3 }}
                      style={{
                        boxShadow: '0 4px 20px rgba(255, 92, 141, 0.08)',
                      }}
                    >
                      <div className="flex items-center gap-4">
                        <motion.div
                          className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center"
                          style={{
                            background: `linear-gradient(135deg, ${option.color}, ${option.color}cc)`,
                          }}
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                        >
                          <Icon className="text-white" size={28} />
                        </motion.div>

                        <div className="flex-1">
                          <h3 className="text-xl mb-1 text-gray-900">
                            {option.title}
                          </h3>
                          <p className="text-gray-600 text-sm">
                            {option.description}
                          </p>
                        </div>

                        <motion.div
                          className="text-gray-400 group-hover:text-gray-900 transition-colors"
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          →
                        </motion.div>
                      </div>

                      {/* Hover glow */}
                      <motion.div
                        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none"
                        style={{
                          boxShadow: `0 0 30px ${option.color}30`,
                        }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.div>
                  </motion.div>
                );
              })}

              {/* Chatbot illustration */}
              <motion.div
                className="flex items-end gap-4 p-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <motion.div
                  className="relative"
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FF7A59] to-[#FF4FA3] flex items-center justify-center">
                    <MessageCircle className="text-white" size={32} />
                  </div>
                  {/* Chat indicator */}
                  <motion.div
                    className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-[#0f0b14]"
                    animate={{
                      scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.div>

                <div className="flex-1 bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl rounded-bl-none p-4 border border-pink-200">
                  <p className="text-gray-900">
                    Need help? I got you 💬
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right - Contact form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div 
                className="relative bg-white rounded-3xl p-8 border border-pink-200"
                style={{
                  boxShadow: '0 10px 40px rgba(255, 92, 141, 0.15)',
                }}
              >
                {/* Glass effect gradient */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-pink-50/50 via-purple-50/50 to-orange-50/50" />

                <div className="relative z-10">
                  <h3 className="text-2xl mb-6 text-gray-900">
                    Send us a message
                  </h3>

                  <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    <div>
                      <label className="block text-gray-700 mb-2 text-sm">
                        Your Email
                      </label>
                      <div className="relative group">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#FF5C8D] transition-colors" size={20} />
                        <motion.input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full bg-pink-50/50 border border-pink-200 rounded-xl pl-12 pr-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#FF5C8D] transition-all"
                          whileFocus={{
                            boxShadow: '0 0 20px rgba(255, 92, 141, 0.3)',
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-700 mb-2 text-sm">
                        Message
                      </label>
                      <motion.textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="How can we help you?"
                        rows={5}
                        className="w-full bg-pink-50/50 border border-pink-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#FF5C8D] transition-all resize-none"
                        whileFocus={{
                          boxShadow: '0 0 20px rgba(255, 92, 141, 0.3)',
                        }}
                      />
                    </div>

                    <motion.button
                      type="submit"
                      className="w-full py-4 rounded-xl text-white flex items-center justify-center gap-2 relative overflow-hidden group"
                      style={{
                        background: 'linear-gradient(135deg, #8B3FFC 0%, #FF5C8D 50%, #FF7A00 100%)',
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      animate={{
                        boxShadow: [
                          '0 0 20px rgba(255, 92, 141, 0.3)',
                          '0 0 30px rgba(139, 63, 252, 0.5)',
                          '0 0 20px rgba(255, 122, 0, 0.3)',
                          '0 0 30px rgba(255, 92, 141, 0.5)',
                        ],
                      }}
                      transition={{
                        boxShadow: { duration: 3, repeat: Infinity },
                      }}
                    >
                      <span className="relative z-10">Send Message</span>
                      <Send size={20} className="relative z-10" />
                      <motion.div
                        className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20"
                        transition={{ duration: 0.3 }}
                      />
                    </motion.button>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
