import { motion } from "motion/react";
import { MapPin, Calendar, Users, Send } from "lucide-react";

const events = [
  {
    id: 1,
    title: "Speed Dating Night",
    location: "Café Mondegar, Mumbai",
    date: "Nov 15, 2025",
    attendees: 24,
    image: "https://images.unsplash.com/photo-1758272134109-ad79f59d696c?w=800",
    color: "#FF7A59",
  },
  {
    id: 2,
    title: "Rooftop Mixer",
    location: "Hauz Khas, Delhi",
    date: "Nov 20, 2025",
    attendees: 32,
    image: "https://images.unsplash.com/photo-1736103252216-10d552a41997?w=800",
    color: "#FF4FA3",
  },
  {
    id: 3,
    title: "Game Night",
    location: "Koramangala, Bangalore",
    date: "Nov 25, 2025",
    attendees: 18,
    image: "https://images.unsplash.com/photo-1700085664050-43cea0e1c3fd?w=800",
    color: "#7B61FF",
  },
];

export function OfflineEventsSection() {
  return (
    <section 
      className="relative py-20 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FFF4FC 0%, #FFE9FB 100%)',
      }}
    >
      {/* Background collage */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 opacity-5 blur-sm"
          style={{
            backgroundImage: `url(https://images.unsplash.com/photo-1758272134109-ad79f59d696c?w=1600)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      </div>

      <div className="relative container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl lg:text-5xl mb-4 bg-gradient-to-r from-[#FF7A59] via-[#FF4FA3] to-[#7B61FF] bg-clip-text text-transparent">
            Real connections happen offline
          </h2>
          <p className="text-xl text-gray-700">
            Join events in your city and meet people IRL ✨
          </p>
        </motion.div>

        {/* Paper airplane animation */}
        <motion.div
          className="absolute top-20 right-10 hidden lg:block"
          animate={{
            x: [-100, 200, -100],
            y: [0, -50, 0],
            rotate: [0, 20, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Send className="text-[#FF4FA3]" size={40} />
        </motion.div>

        {/* Event cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <motion.div
                className="group relative cursor-pointer"
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Glass morphism card */}
                <div 
                  className="relative bg-white/90 backdrop-blur-xl rounded-3xl overflow-hidden border border-pink-100"
                  style={{
                    boxShadow: '0 10px 40px rgba(255, 92, 141, 0.15)',
                  }}
                >
                  {/* Confetti on hover */}
                  <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {[...Array(12)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 rounded-full"
                        style={{
                          background: ['#FF7A59', '#FF4FA3', '#7B61FF', '#FF5C8D'][i % 4],
                          left: `${10 + i * 8}%`,
                          top: '50%',
                        }}
                        initial={{ y: 0, opacity: 0, rotate: 0 }}
                        whileHover={{
                          y: [0, -100, -200],
                          opacity: [0, 1, 0],
                          rotate: [0, 360],
                          x: [(i % 2 === 0 ? 1 : -1) * Math.random() * 50],
                        }}
                        transition={{
                          duration: 1.5,
                          delay: i * 0.05,
                        }}
                      />
                    ))}
                  </div>
                  {/* Event image */}
                  <div className="relative h-48 overflow-hidden">
                    <motion.img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                    />
                    
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

                    {/* Attendees badge */}
                    <motion.div
                      className="absolute top-4 right-4 bg-black/50 backdrop-blur-md rounded-full px-3 py-1 flex items-center gap-2"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      <Users size={16} className="text-white" />
                      <span className="text-white text-sm">{event.attendees}</span>
                    </motion.div>
                  </div>

                  {/* Event details */}
                  <div className="p-6">
                    <h3 className="text-xl mb-3 text-gray-900">
                      {event.title}
                    </h3>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-gray-600 text-sm">
                        <MapPin size={16} style={{ color: event.color }} />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 text-sm">
                        <Calendar size={16} style={{ color: event.color }} />
                        <span>{event.date}</span>
                      </div>
                    </div>

                    {/* RSVP Button */}
                    <motion.button
                      className="w-full py-3 rounded-full text-white relative overflow-hidden"
                      style={{
                        background: `linear-gradient(135deg, ${event.color}, ${event.color}cc)`,
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <motion.span
                        className="relative z-10"
                        animate={{
                          textShadow: [
                            '0 0 0px rgba(255,255,255,0)',
                            `0 0 10px ${event.color}`,
                            '0 0 0px rgba(255,255,255,0)',
                          ],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        RSVP Now
                      </motion.span>
                      
                      {/* Glow effect on hover */}
                      <motion.div
                        className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20"
                        transition={{ duration: 0.3 }}
                      />
                    </motion.button>
                  </div>

                  {/* Colored border glow */}
                  <motion.div
                    className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 pointer-events-none"
                    style={{
                      boxShadow: `0 0 30px ${event.color}60`,
                    }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <p className="text-gray-600 mb-4">
            More events coming to your city soon! 🎉
          </p>
          <motion.button
            className="px-8 py-3 rounded-full border-2 border-[#FF4FA3] text-[#FF4FA3] hover:bg-[#FF4FA3]/10 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Events
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
