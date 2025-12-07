"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import PlaneAnimation from "./PlaneAnimation";

const destinations = [
  {
    id: 1,
    city: "Kuala Lumpur",
    desc: "Marvel at the Petronas Towers and vibrant street life.",
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 2,
    city: "Langkawi",
    desc: "Escape to pristine beaches and the legendary Sky Bridge.",
    image: "/dest_langkawi.png"
  },
  {
    id: 3,
    city: "Genting Highlands",
    desc: "Enjoy cool weather and world-class entertainment above the clouds.",
    image: "/dest_genting.png"
  }
];

export default function Destinations() {
  const [showAnimation, setShowAnimation] = useState(false);

  const handleExploreClick = (city) => {
    setShowAnimation(true);
    setTimeout(() => {
      window.open(`https://wa.me/+916363852132?text=I'm%20interested%20in%20the%20${city}%20package.%20Please%20provide%20more%20details.`, "_blank");
      
      setTimeout(() => {
        setShowAnimation(false);
      }, 1000);
    }, 2000);
  };

  return (
    <section id="destinations" className="py-24 px-4 bg-gray-50 dark:bg-[#1a1a1a]">
      <PlaneAnimation 
        isVisible={showAnimation} 
        onComplete={() => setShowAnimation(false)} 
      />
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white font-serif" style={{ fontFamily: 'var(--font-cinzel)' }}>
            Explore Malaysia
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            From urban jungles to tropical paradises, find your perfect Malaysian getaway.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {destinations.map((place, index) => (
            <motion.div 
              key={place.id} 
              className="group bg-white dark:bg-[#121212] rounded-2xl shadow-lg overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              whileHover={{ y: -10 }}
            >
              <div className="relative h-72 w-full overflow-hidden">
                <Image 
                  src={place.image} 
                  alt={place.city} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white font-serif">
                  {place.city}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  {place.desc}
                </p>
                <button 
                  onClick={() => handleExploreClick(place.city)}
                  className="bg-[#0F4C5C] dark:bg-[#FB8B24] text-white font-semibold tracking-wide uppercase text-sm px-6 py-3 rounded-full hover:bg-[#146B80] dark:hover:bg-[#e07a1e] transition-colors shadow-md hover:shadow-lg"
                >
                  Explore Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}