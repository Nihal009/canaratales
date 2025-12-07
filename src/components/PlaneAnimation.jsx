"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane } from 'lucide-react';

const PlaneAnimation = ({ isVisible, onComplete }) => {
  return (
    <AnimatePresence onExitComplete={onComplete}>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Backdrop blur/overlay */}
          <motion.div
            className="absolute inset-0 bg-white/30 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Cloud 1 - Foreground */}
          <motion.div 
             className="absolute top-1/4 left-[-200px] w-64 h-32 bg-white rounded-full opacity-80 blur-xl"
             initial={{ x: -200 }}
             animate={{ x: '120vw' }}
             transition={{ duration: 1.5, ease: "linear" }}
          />

          {/* Cloud 2 - Background */}
           <motion.div 
             className="absolute bottom-1/3 left-[-300px] w-96 h-48 bg-white/60 rounded-full opacity-60 blur-2xl"
             initial={{ x: -300 }}
             animate={{ x: '120vw' }}
             transition={{ duration: 2, ease: "linear", delay: 0.2 }}
          />

          {/* The Plane */}
          <motion.div
            className="relative z-10 text-[#25D366] drop-shadow-2xl"
            initial={{ x: '-100vw', y: '20vh', scale: 0.5, rotate: 15 }}
            animate={{ x: '100vw', y: '-20vh', scale: 1.5, rotate: 0 }}
            transition={{ 
              duration: 2.5, 
              ease: "easeInOut",
            }}
          >
            {/* Trail */}
            <motion.div 
                className="absolute right-full top-1/2 h-1 bg-white/50 rounded-full blur-sm"
                style={{ width: '50vw', transformOrigin: 'right' }}
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
            />
            
            <Plane size={120} strokeWidth={1.5} fill="currentColor" className="text-[#25D366]" />
          </motion.div>

          {/* Text that appears briefly */}
          <motion.h2
            className="absolute bottom-20 text-4xl md:text-6xl font-serif text-gray-900 font-bold tracking-wider"
            style={{ fontFamily: 'var(--font-cinzel)' }}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            Let's Fly!
          </motion.h2>

        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PlaneAnimation;
