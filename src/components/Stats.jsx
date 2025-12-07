"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "Happy Travelers", value: "10k+" },
  { label: "Destinations", value: "50+" },
  { label: "Years Experience", value: "12+" },
  { label: "Awards Won", value: "25" },
];

export default function Stats() {
  return (
    <section className="py-16 bg-[#0F4C5C] text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <h3 className="text-4xl md:text-5xl font-bold mb-2 text-[#FB8B24] font-serif" style={{ fontFamily: 'var(--font-cinzel)' }}>
                {stat.value}
              </h3>
              <p className="text-gray-200 text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
