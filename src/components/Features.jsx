"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const features = [
  {
    image: "/mission_experts.png",
    title: "Malaysia Experts",
    desc: "We know Malaysia inside out. From hidden gems in Penang to the best spots in KL, we guide you to the best."
  },
  {
    image: "/mission_rates.png",
    title: "Best Rates",
    desc: "Exclusive deals on top-rated hotels and attractions across Malaysia, ensuring luxury within reach."
  },
  {
    image: "/mission_support.png",
    title: "24/7 Local Support",
    desc: "Our team is always available to assist you, ensuring a smooth and worry-free Malaysian adventure."
  }
];

export default function Features() {
  return (
    <section id="about" className="py-24 px-4 bg-white dark:bg-[#121212]">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-20">
          {/* Image Section */}
          <motion.div 
            className="w-full lg:w-1/2 relative rounded-2xl overflow-hidden shadow-xl"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Image
              src="/canaratales_story.png"
              alt="Canara Tales Story"
              width={800}
              height={1000}
              className="w-full h-auto object-contain"
            />
          </motion.div>

          {/* Text Section */}
          <motion.div 
            className="w-full lg:w-1/2 text-center lg:text-left"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white font-serif" style={{ fontFamily: 'var(--font-cinzel)' }}>
              Why Travel with CanaraTales?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
              We handle every detail of your journey, ensuring a seamless and unforgettable experience from start to finish. Our story is built on a passion for exploration and a commitment to providing the best travel experiences in Malaysia.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, idx) => (
            <motion.div 
              key={idx} 
              className="text-center p-8 rounded-2xl hover:bg-gray-50 dark:hover:bg-[#1a1a1a] transition-colors duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.5 }}
            >
              <div className="relative w-full h-48 mb-6 rounded-xl overflow-hidden shadow-md">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}