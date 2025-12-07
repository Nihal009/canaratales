"use client";

import { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import PlaneAnimation from "./PlaneAnimation";

export default function FixedWhatsApp() {
  const [isVisible, setIsVisible] = useState(true);
  const [showAnimation, setShowAnimation] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        const rect = contactSection.getBoundingClientRect();
        // Hide if contact section is in view (or close to it)
        if (rect.top < window.innerHeight && rect.bottom >= 0) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Trigger once on mount to check initial position
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = () => {
    setShowAnimation(true);
    setTimeout(() => {
      window.open("https://wa.me/+916363852132?text=I'm%20inquiring%20about%20travel%20packages.%20", "_blank");
      
      setTimeout(() => {
        setShowAnimation(false);
      }, 1000);
    }, 2000);
  };

  return (
    <>
      <PlaneAnimation 
        isVisible={showAnimation} 
        onComplete={() => setShowAnimation(false)} 
      />
      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleClick}
            className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:shadow-[#25D366]/50 transition-shadow"
          >
            <FaWhatsapp className="text-3xl" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
