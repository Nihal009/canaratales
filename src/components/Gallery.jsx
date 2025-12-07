"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const images = [
  "/gallery_1.png", // KL Towers
  "/gallery_2.png", // Langkawi/Beach
  "/gallery_3.png", // Penang/Street
  "/gallery_4.png", // Cameron Highlands
  "/gallery_5.png", // Batu Caves
  "/gallery_6.png", // Food
];

export default function Gallery() {
  return (
    <section className="py-24 bg-white dark:bg-[#121212]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white font-serif" style={{ fontFamily: 'var(--font-cinzel)' }}>
            Moments Captured
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A glimpse into the unforgettable memories created by our travelers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {images.map((src, index) => (
            <motion.div
              key={index}
              className={`relative h-64 md:h-80 rounded-2xl overflow-hidden cursor-pointer ${
                index === 0 || index === 5 ? "md:col-span-2" : ""
              }`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
            >
              <Image
                src={src}
                alt={`Gallery Image ${index + 1}`}
                fill
                className="object-cover transition-transform duration-500 hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 hover:bg-black/0 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
