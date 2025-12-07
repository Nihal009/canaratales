"use client";

import { motion } from "framer-motion";
import { MdExplore, MdKeyboardArrowDown } from "react-icons/md";

export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col justify-center items-center text-center text-white overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" /> {/* Overlay */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-beautiful-beach-coastline-40046-large.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight drop-shadow-2xl font-serif" style={{ fontFamily: 'var(--font-cinzel)' }}>
            Discover the Soul of <span className="text-[#FB8B24]">Malaysia</span>
          </h1>
          <p className="mb-10 text-lg md:text-2xl font-light max-w-2xl mx-auto drop-shadow-md text-gray-100">
            From the heights of Genting to the beaches of Langkawi. Experience True Asia with CanaraTales.
          </p>
          
          <motion.a
            href="#destinations"
            className="inline-flex items-center gap-2 bg-[#0F4C5C] hover:bg-[#146B80] text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-lg hover:shadow-[#0F4C5C]/50 hover:-translate-y-1"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <MdExplore className="text-2xl" />
            Start Exploring
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <MdKeyboardArrowDown className="text-5xl text-white/80" />
      </motion.div>
    </section>
  );
}