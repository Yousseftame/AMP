import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <section className="bg-[#2B3133] relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Noise Texture */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.15] mix-blend-overlay pointer-events-none" 
        style={{ 
          backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')",
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px'
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex flex-col items-center"
        >
          <h1 className="text-[120px] md:text-[180px] leading-none font-semibold text-white tracking-tighter mb-2">
            404
          </h1>
          <h2 className="text-[24px] md:text-[32px] font-light text-white/80 mb-12 font-['Playfair_Display'] italic">
            Lost in the digital space.
          </h2>

          <div 
            onClick={() => navigate('/')}
            className="flex items-center gap-[1px] group cursor-pointer"
          >
            <div className="bg-[#F6F6F6] text-[#1E2325] w-[52px] h-[52px] rounded-full flex items-center justify-center">
              <ArrowLeft size={26} strokeWidth={1.25} className="translate-x-0 transition-transform duration-300 group-hover:-translate-x-1" />
            </div>
            <div className="bg-[#F6F6F6] text-[#1E2325] px-7 h-[52px] rounded-full flex items-center justify-center">
              <span className="text-[17px] font-normal tracking-wide">RETURN HOME</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
