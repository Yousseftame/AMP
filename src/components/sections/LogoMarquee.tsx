import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Zap, Layers, Fingerprint, RefreshCw, BarChart2 } from 'lucide-react';

const logos = [
  {
    icon: <RefreshCw size={20} strokeWidth={1.5} />,
    name: "Branded Content",
    style: "normal",
  },
  {
    icon: <Zap size={20} strokeWidth={1.5} />,
    name: "Documentary",
    style: "bold",
  },
  {
    icon: <Globe size={20} strokeWidth={1.5} />,
    name: "Experiential",
    style: "normal",
  },
  {
    icon: <Fingerprint size={20} strokeWidth={1.5} />,
    name: "Post & Sound",
    style: "bold",
  },
  {
    icon: <Layers size={20} strokeWidth={1.5} />,
    name: "Commercials ",
    style: "normal",
  },
  {
    icon: <BarChart2 size={20} strokeWidth={1.5} />,
    name: "Original Series ",
    style: "bold",
  },
];

// Duplicate for seamless infinite loop
const items = [...logos, ...logos, ...logos];

export default function LogoMarquee() {
  return (
    <div className="w-full py-8 md:py-16">
      {/* Marquee track with CSS Mask for true transparent fading over the noise background */}
      <div 
        className="relative overflow-hidden w-full"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)'
        }}
      >
        {/* Scrolling track */}
        <div className="flex overflow-hidden">
          <motion.div
            className="flex items-center gap-0 shrink-0"
            animate={{ x: ['0%', '-33.33%'] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          >
            {items.map((logo, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-10 opacity-80 hover:opacity-100 transition-opacity duration-300 shrink-0 select-none"
              >
                <span className="text-white">{logo.icon}</span>
                <span
                  className={`text-white text-base tracking-widest whitespace-nowrap ${
                    logo.style === 'bold' ? 'font-semibold uppercase' : 'font-normal'
                  }`}
                >
                  {logo.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
