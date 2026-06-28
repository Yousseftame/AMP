import React, { useState, useEffect } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';

const menuVariants: Variants = {
  hidden: { opacity: 0, y: '-100%' },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.6, 
      ease: [0.76, 0, 0.24, 1],
      when: "beforeChildren",
      staggerChildren: 0.1
    } 
  },
  exit: { 
    opacity: 0,
    y: '-100%',
    transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } 
  }
};

const linkVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = [
    { name: 'About', path: '#about' },
    { name: 'Work', path: '#work' },
    { name: 'Services', path: '#services' },
  ];

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <motion.nav 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 3.5 }}
        className="absolute top-0 left-0 right-0 z-[50] w-full"
      >
        <div className="flex items-center justify-between px-6 md:px-16 lg:px-8 py-8 max-w-7xl mx-auto">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group relative z-[60]">
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '24px' }}>
              <div style={{ width: '5px', height: '42%', backgroundColor: isOpen ? 'white' : '#0D0A07', transition: 'background-color 500ms', borderRadius: '1px', transformOrigin: 'bottom', animation: 'ampEq 1.4s ease-in-out infinite' }}></div>
              <div style={{ width: '5px', height: '70%', backgroundColor: isOpen ? 'white' : '#0D0A07', transition: 'background-color 500ms', borderRadius: '1px', transformOrigin: 'bottom', animation: 'ampEq 1.4s ease-in-out infinite .18s' }}></div>
              <div style={{ width: '5px', height: '100%', backgroundColor: isOpen ? 'white' : '#0D0A07', transition: 'background-color 500ms', borderRadius: '1px', transformOrigin: 'bottom', animation: 'ampEq 1.4s ease-in-out infinite .36s' }}></div>
              <div style={{ width: '5px', height: '74%', backgroundColor: isOpen ? 'white' : '#0D0A07', transition: 'background-color 500ms', borderRadius: '1px', transformOrigin: 'bottom', animation: 'ampEq 1.4s ease-in-out infinite .54s' }}></div>
              <div style={{ width: '5px', height: '50%', backgroundColor: isOpen ? 'white' : '#0D0A07', transition: 'background-color 500ms', borderRadius: '1px', transformOrigin: 'bottom', animation: 'ampEq 1.4s ease-in-out infinite .72s' }}></div>
            </div>
            <span className={`font-bold text-[22px] tracking-tight transition-colors duration-500 ${isOpen ? 'text-white' : 'text-[#1E2325]'}`}>
              AMP
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.path}
                className="text-[#1E2325] hover:opacity-70 transition-opacity font-medium text-[16px]"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action Buttons & Mobile Toggle */}
          <div className="flex items-center gap-4 relative z-[60]">
            <a href="#contact" className="hidden sm:flex items-center gap-[1px] group cursor-pointer">
              <div className="bg-[#1E2325] text-white px-5 h-[44px] rounded-full flex items-center justify-center">
                <span className="text-[13px] font-normal tracking-wide">GET IN TOUCH</span>
              </div>
              <div className="bg-[#1E2325] text-white w-[44px] h-[44px] rounded-full flex items-center justify-center">
                <ArrowRight size={20} strokeWidth={1.25} className="-rotate-45 transition-transform duration-300 group-hover:rotate-0" />
              </div>
            </a>
            
            <button 
              className={`md:hidden p-2 focus:outline-none transition-colors duration-500 ${isOpen ? 'text-white' : 'text-[#1E2325]'}`}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Full Screen Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[55] bg-[#1E2325] flex flex-col justify-center px-8"
          >
            {/* Noise Overlay */}
            <div 
              className="absolute inset-0 z-0 opacity-[0.15] mix-blend-overlay pointer-events-none" 
              style={{ 
                backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')",
                backgroundRepeat: 'repeat',
                backgroundSize: '200px 200px'
              }}
            />

            <div className="relative z-10 flex flex-col gap-8 w-full mt-12">
              {navLinks.map((link) => (
                <motion.div key={link.name} variants={linkVariants} className="overflow-hidden">
                  <a 
                    href={link.path}
                    onClick={handleLinkClick}
                    className="inline-block text-white text-[56px] leading-none font-normal tracking-tight hover:text-white/70 transition-colors"
                  >
                    {link.name}
                  </a>
                </motion.div>
              ))}

              <motion.div variants={linkVariants} className="mt-8 pt-8 border-t border-white/20">
                <a 
                  href="#contact" 
                  onClick={handleLinkClick}
                  className="flex items-center gap-[1px] group cursor-pointer w-fit"
                >
                  <div className="bg-white text-[#1E2325] px-8 h-[60px] rounded-full flex items-center justify-center">
                    <span className="text-[16px] font-medium tracking-wide">GET IN TOUCH</span>
                  </div>
                  <div className="bg-white text-[#1E2325] w-[60px] h-[60px] rounded-full flex items-center justify-center">
                    <ArrowRight size={28} strokeWidth={1.5} className="-rotate-45 transition-transform duration-300 group-hover:rotate-0" />
                  </div>
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
