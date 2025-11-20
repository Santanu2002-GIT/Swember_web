import { motion } from "motion/react";
import { useRef, useState } from "react";
import { Heart, X, Star, MapPin } from "lucide-react";

const stories = [
  { id: 1, name: "Ananya", color: "from-[#FF7A59] to-[#FF4FA3]", image: "https://images.unsplash.com/photo-1557353425-09253747c2bf?w=400" },
  { id: 2, name: "Rahul", color: "from-[#7B61FF] to-[#FF4FA3]", image: "https://images.unsplash.com/photo-1543132220-e7fef0b974e7?w=400" },
  { id: 3, name: "Priya", color: "from-[#FF4FA3] to-[#7B61FF]", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400" },
  { id: 4, name: "Arjun", color: "from-[#FF7A59] to-[#7B61FF]", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400" },
  { id: 5, name: "Sneha", color: "from-[#FF4FA3] to-[#FF7A59]", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400" },
  { id: 6, name: "Vikram", color: "from-[#7B61FF] to-[#FF7A59]", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400" },
];

const profiles = [
  { 
    id: 1, 
    name: "Ananya", 
    age: 24, 
    city: "Mumbai", 
    bio: "Coffee lover ☕ | Travel addict ✈️ | Spreading good vibes 🌟",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600",
    lifestyle: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800"
  },
  { 
    id: 2, 
    name: "Rahul", 
    age: 26, 
    city: "Delhi", 
    bio: "Fitness enthusiast 💪 | Foodie 🍕 | Let's explore together 🎨",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
    lifestyle: "https://images.unsplash.com/photo-1551843073-4a9a5b6fcd5f?w=800"
  },
  { 
    id: 3, 
    name: "Priya", 
    age: 23, 
    city: "Bangalore", 
    bio: "Book lover 📚 | Yoga & zen 🧘‍♀️ | Making memories daily 💫",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600",
    lifestyle: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800"
  },
];

export function DynamicFeedPreview() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [hoveredStory, setHoveredStory] = useState<number | null>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section 
      className="relative py-20 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FFFFFF 0%, #FFF2F7 100%)'
      }}
    >
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl lg:text-5xl text-center mb-4 bg-gradient-to-r from-[#FF7A59] to-[#FF4FA3] bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Share stories, not just selfies.
        </motion.h2>

        <motion.p
          className="text-center text-gray-600 mb-12 text-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Connect through moments that matter
        </motion.p>

        {/* Stories scroll */}
        <div className="mb-12 overflow-hidden">
          <motion.div
            ref={scrollRef}
            className="flex gap-6 pb-4 overflow-x-auto scrollbar-hide px-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {[...stories, ...stories].map((story, index) => (
              <motion.div
                key={`${story.id}-${index}`}
                className="flex-shrink-0"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                onHoverStart={() => setHoveredStory(story.id)}
                onHoverEnd={() => setHoveredStory(null)}
              >
                <div className="relative">
                  <motion.div
                    className={`w-20 h-20 rounded-full bg-gradient-to-br ${story.color} p-1 relative`}
                    animate={{
                      scale: hoveredStory === story.id ? 1.1 : 1,
                      rotate: hoveredStory === story.id ? 5 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Glow ring on hover */}
                    <motion.div
                      className={`absolute inset-0 rounded-full bg-gradient-to-br ${story.color}`}
                      style={{
                        filter: 'blur(10px)',
                        opacity: 0,
                      }}
                      animate={{
                        opacity: hoveredStory === story.id ? 0.6 : 0,
                        scale: hoveredStory === story.id ? [1, 1.2, 1] : 1,
                      }}
                      transition={{ duration: 1, repeat: hoveredStory === story.id ? Infinity : 0 }}
                    />
                    <div className="relative w-full h-full rounded-full bg-white p-0.5">
                      <img
                        src={story.image}
                        alt={story.name}
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>
                  </motion.div>
                  <p className="text-center mt-2 text-sm text-gray-700">{story.name}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Tinder-style Feed Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {profiles.map((profile, index) => (
            <motion.div
              key={profile.id}
              className="group relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              onHoverStart={() => setHoveredCard(profile.id)}
              onHoverEnd={() => setHoveredCard(null)}
            >
              <motion.div
                className="relative rounded-3xl overflow-hidden bg-white"
                style={{
                  boxShadow: '0 10px 30px rgba(255, 92, 141, 0.12), 0 1px 8px rgba(0, 0, 0, 0.05)',
                }}
                whileHover={{ 
                  y: -8,
                  boxShadow: '0 20px 50px rgba(255, 92, 141, 0.25), 0 4px 16px rgba(0, 0, 0, 0.08)',
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Top Profile Section */}
                <div className="p-5 flex items-center gap-3 border-b border-pink-100">
                  <div className="relative">
                    <img
                      src={profile.image}
                      alt={profile.name}
                      className="w-14 h-14 rounded-full object-cover ring-2 ring-pink-200"
                    />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-white"></div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-gray-900">{profile.name}, {profile.age}</h3>
                    </div>
                    <div className="flex items-center gap-1 text-gray-500 text-sm">
                      <MapPin size={14} />
                      <span>{profile.city}</span>
                    </div>
                  </div>
                </div>

                {/* Large Lifestyle Image */}
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={profile.lifestyle}
                    alt={`${profile.name}'s lifestyle`}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Floating Blurred Action Icons */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 p-4 flex justify-center gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ 
                      opacity: hoveredCard === profile.id ? 1 : 0,
                      y: hoveredCard === profile.id ? 0 : 20,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Reject Button */}
                    <motion.button
                      className="w-14 h-14 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-lg"
                      whileHover={{ 
                        scale: 1.15,
                        boxShadow: '0 8px 30px rgba(255, 92, 141, 0.4)',
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <X className="text-[#FF5C8D]" size={28} strokeWidth={2.5} />
                    </motion.button>

                    {/* Match/Star Button */}
                    <motion.button
                      className="w-16 h-16 rounded-full bg-gradient-to-br from-[#8B3FFC] to-[#FF5C8D] flex items-center justify-center shadow-xl"
                      whileHover={{ 
                        scale: 1.15,
                        boxShadow: '0 8px 40px rgba(139, 63, 252, 0.5)',
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Star className="text-white" size={28} fill="white" />
                    </motion.button>

                    {/* Like Button */}
                    <motion.button
                      className="w-14 h-14 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-lg"
                      whileHover={{ 
                        scale: 1.15,
                        boxShadow: '0 8px 30px rgba(255, 122, 0, 0.4)',
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Heart className="text-[#FF7A00]" size={26} fill="#FF7A00" />
                    </motion.button>
                  </motion.div>

                  {/* Gradient overlay for readability */}
                  <div 
                    className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
                    style={{
                      background: 'linear-gradient(to top, rgba(0,0,0,0.3), transparent)'
                    }}
                  />
                </div>

                {/* Bio Footer */}
                <div className="p-5 bg-gradient-to-br from-pink-50 to-purple-50">
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {profile.bio}
                  </p>
                </div>

                {/* Soft glow effect on hover */}
                <motion.div
                  className="absolute inset-0 rounded-3xl pointer-events-none"
                  style={{
                    background: 'linear-gradient(135deg, rgba(139, 63, 252, 0.1), rgba(255, 92, 141, 0.1), rgba(255, 122, 0, 0.1))',
                    opacity: 0,
                  }}
                  animate={{ 
                    opacity: hoveredCard === profile.id ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              left: `${15 + i * 20}%`,
              top: `${20 + (i % 2) * 30}%`,
              background: i % 3 === 0 ? '#FF5C8D' : i % 3 === 1 ? '#8B3FFC' : '#FF7A00',
              opacity: 0.2,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.5, 0.2],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>
    </section>
  );
}
