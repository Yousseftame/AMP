import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

import img1 from '@/assets/2u8ygvlIQjHTx6WH7YbBrA9UcEU (1).png';
import img2 from '@/assets/EKOgTR9G2g6XvBP7MM3OTP1Ubo.png';
import img3 from '@/assets/VhISKNWI9OBLHkvGRYnKNtRakM (3).png';
import img4 from '@/assets/fr3tcuvrhcc92fVb42dWaZgMiY0 (1).png';
import img5 from '@/assets/qvHVjBQ3YMUybtpO7OOKQOKHNA (1).png';
import img6 from '@/assets/v60krc4Q1kxdiaOdGzy14IKqJw (1).png';
import img7 from '@/assets/v9iF5w3VgVnlMzAUePKmFOO3Q (3).png';
import img8 from '@/assets/section.png';

const images = [
  { src: img1, className: "w-[180px] h-[220px]" },
  { src: img2, className: "w-[240px] h-[180px]" },
  { src: img3, className: "w-[250px] h-[320px]" },
  { src: img4, className: "w-[160px] h-[240px]" },
  { src: img5, className: "w-[220px] h-[300px]" },
  { src: img8, className: "w-[260px] h-[350px]" },
  { src: img6, className: "w-[240px] h-[200px]" },
  { src: img7, className: "w-[190px] h-[280px]" },
];

export default function GallerySection() {
  return (
    <section className="bg-[#FAFAFA] relative w-full pt-24 md:pt-32 pb-0 overflow-hidden flex flex-col gap-16 md:gap-24">
      {/* Noise Texture */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.4] mix-blend-overlay pointer-events-none" 
        style={{ 
          backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')",
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px'
        }}
      />

      <style>
        {`
          @keyframes scroll-left {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll-left {
            animation: scroll-left 40s linear infinite;
          }
        `}
      </style>

      {/* Top Text Header */}
      <div className="relative z-10 w-full px-[8%] md:px-[13%] flex flex-col md:flex-row md:items-end justify-between gap-8">
        <motion.h2 
          className="text-[#1E2325] text-[48px] md:text-[56px] lg:text-[64px] leading-[1.1] font-normal tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          Let AMP spark<br />your next big move.
        </motion.h2>
        
        <motion.button 
          className="flex items-center gap-3 text-[#1E2325] hover:opacity-70 transition-opacity uppercase tracking-widest text-[20px] font-semibold group pb-2 cursor-pointer"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          GET IN TOUCH <ArrowRight size={32} strokeWidth={1.5} className="-rotate-45 transition-transform duration-300 group-hover:rotate-0" />
        </motion.button>
      </div>

      {/* Gallery Marquee */}
      <div className="relative z-10 w-full overflow-hidden mt-4">
        <div className="flex w-max animate-scroll-left items-end">
          {/* Duplicate array for infinite scroll effect */}
          {[...images, ...images].map((img, idx) => (
            <div key={idx} className={`${img.className} shrink-0`}>
              <img src={img.src} alt="Gallery item" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
