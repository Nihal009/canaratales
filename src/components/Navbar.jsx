"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";
import { MdMenu, MdClose } from "react-icons/md";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const menuItems = ["Home", "Destinations", "About", "Contact"];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-white/80 dark:bg-[#121212]/80 backdrop-blur-md shadow-md py-2" 
          : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="relative flex items-center shrink-0">
          <div className="relative h-14 w-48 md:h-16 md:w-64">
            <Image 
              src="/canaratales.png" 
              alt="Canara Tales Logo"
              fill
              className="object-contain object-left scale-300 origin-left"
              priority 
            />
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-8">
          {menuItems.map((item) => (
            <Link 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className={`text-lg font-medium transition-colors ${
                scrolled ? "text-gray-800 dark:text-gray-200" : "text-white"
              } hover:text-[#FB8B24]`}
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`md:hidden p-2 z-50 relative ${scrolled || isOpen ? "text-gray-900 dark:text-white" : "text-white"}`}
      >
        {isOpen ? <MdClose className="text-3xl" /> : <MdMenu className="text-3xl" />}
      </button>
      </div>

      {/* Mobile Dropdown Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white dark:bg-[#121212] z-40 flex flex-col justify-center items-center md:hidden"
          >
             <div className="flex flex-col gap-8 text-center">
               {menuItems.map((item) => (
                <Link 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  className="text-2xl font-bold text-gray-800 dark:text-gray-200 hover:text-[#FB8B24] transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </Link>
              ))}
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}