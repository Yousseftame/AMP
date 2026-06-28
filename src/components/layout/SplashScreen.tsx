import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Wait for the sequence to finish, then unmount (slide up)
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2800); // Total 2.8 seconds

    // Prevent scrolling while splash screen is active
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ y: "-100vh" }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1E2325]"
        >
          {/* Noise Texture */}
          <div 
            className="absolute inset-0 z-0 opacity-[0.25] mix-blend-overlay pointer-events-none" 
            style={{ 
              backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')",
              backgroundRepeat: 'repeat',
              backgroundSize: '200px 200px'
            }}
          />
          
          <div className="relative z-10 flex items-center justify-center gap-6 md:gap-8 overflow-hidden px-8">
            {/* Scaled up equalizer logo */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.3 }}
              style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '64px' }}
            >
              <div style={{ width: '12px', height: '42%', background: '#DDA94B', borderRadius: '2px', transformOrigin: 'bottom', animation: 'ampEq 1.4s ease-in-out infinite' }}></div>
              <div style={{ width: '12px', height: '70%', background: '#DDA94B', borderRadius: '2px', transformOrigin: 'bottom', animation: 'ampEq 1.4s ease-in-out infinite .18s' }}></div>
              <div style={{ width: '12px', height: '100%', background: '#DDA94B', borderRadius: '2px', transformOrigin: 'bottom', animation: 'ampEq 1.4s ease-in-out infinite .36s' }}></div>
              <div style={{ width: '12px', height: '74%', background: '#DDA94B', borderRadius: '2px', transformOrigin: 'bottom', animation: 'ampEq 1.4s ease-in-out infinite .54s' }}></div>
              <div style={{ width: '12px', height: '50%', background: '#DDA94B', borderRadius: '2px', transformOrigin: 'bottom', animation: 'ampEq 1.4s ease-in-out infinite .72s' }}></div>
            </motion.div>

            {/* Typography */}
            <motion.h1 
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
              className="text-white text-[72px] md:text-[100px] lg:text-[120px] font-bold tracking-tight leading-none"
            >
              AMP
            </motion.h1>
            
            {/* Elegant period that pops in */}
            <motion.span
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: "backOut", delay: 1 }}
              className="text-[#DDA94B] text-[72px] md:text-[100px] lg:text-[120px] font-bold leading-none -ml-4"
            >
              .
            </motion.span>
          </div>
          
          {/* Subtle elegant loading line */}
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-[240px] md:w-[320px] h-[1px] bg-white/10 overflow-hidden">
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ duration: 1.8, ease: "easeInOut", delay: 0.6 }}
              className="w-full h-full bg-[#DDA94B]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
