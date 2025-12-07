"use client";

import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";
import PlaneAnimation from "./PlaneAnimation";

export default function CTA() {
  const [showAnimation, setShowAnimation] = useState(false);

  const handleWhatsAppClick = (e) => {
    e.preventDefault();
    setShowAnimation(true);
    
    // Wait for animation to complete before redirecting
    // The animation takes about 2.5s, so we'll redirect slightly before it ends or after
    setTimeout(() => {
      window.open("https://wa.me/+916363852132?text=I'm%20inquiring%20about%20travel%20packages.%20", "_blank");
      
      // Reset animation after it's done so it can be triggered again
      setTimeout(() => {
        setShowAnimation(false);
      }, 1000);
    }, 2000);
  };

  return (
    <section id="contact" className="py-24 px-4 text-center bg-white dark:bg-[#121212]">
      <PlaneAnimation 
        isVisible={showAnimation} 
        onComplete={() => setShowAnimation(false)} 
      />
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">
          Have Questions? Lets Chat!
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-10">
          Our travel experts are ready to help you plan your dream vacation. Connect with us instantly and get a personalized quote.
        </p>
        <motion.a 
          href="https://wa.me/+916363852132?text=I'm%20inquiring%20about%20travel%20packages.%20" 
          onClick={handleWhatsAppClick}
          className="inline-flex items-center gap-3 bg-[#25D366] text-white font-bold py-4 px-10 rounded-full shadow-lg hover:shadow-xl cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaWhatsapp className="text-2xl" />
          <span className="text-lg">Chat on WhatsApp</span>
        </motion.a>
      </div>
    </section>
  );
}