import React, { useState, useEffect } from 'react';
import { motion, type Variants } from 'framer-motion';

// Imports for images
import img1 from '@/assets/2u8ygvlIQjHTx6WH7YbBrA9UcEU (1).png';
import img2 from '@/assets/EKOgTR9G2g6XvBP7MM3OTP1Ubo.png';
import img3 from '@/assets/TWOqDfYTYLpmjpIpzH23KjDxJmA (2).png';
import img4 from '@/assets/VhISKNWI9OBLHkvGRYnKNtRakM (3).png';
import img5 from '@/assets/fr3tcuvrhcc92fVb42dWaZgMiY0 (1).png';
import img6 from '@/assets/qvHVjBQ3YMUybtpO7OOKQOKHNA (1).png';
import img7 from '@/assets/s1S9fPZ18MTx8XwZarkezh4Bk (2).png';
import img8 from '@/assets/v60krc4Q1kxdiaOdGzy14IKqJw (1).png';
import img9 from '@/assets/v9iF5w3VgVnlMzAUePKmFOO3Q (3).png';

const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9];

// Stagger container for title lines
const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function OrbitSection() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Mobile: smaller radius and images so the carousel fits on screen
  const radius    = isMobile ? 200  : 438;
  const imgW      = isMobile ? 140  : 300;
  const imgH      = isMobile ? 93   : 200;
  const carouselH = isMobile ? 260  : 500;
  const totalImages = images.length;

  return (
    <section className="bg-[#2B3133] relative w-full md:min-h-screen flex flex-col justify-start py-24 px-[8%] md:px-[13%] overflow-hidden">
      {/* Noise Texture */}
      <div
        className="absolute inset-0 z-0 opacity-[0.15] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')",
          backgroundRepeat: "repeat",
          backgroundSize: "200px 200px",
        }}
      />

      {/* Title — staggered lines animate in on scroll */}
      <motion.div
        className="relative z-10 w-full mb-16"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <h2 className="text-white text-[40px] md:text-[56px] lg:text-[64px] xl:text-[72px] leading-[1.1] font-normal tracking-tight">
          {["Three studios.", "One signal."].map((line, li) => (
            <motion.span key={li} variants={fadeUpVariants} className="block">
              {line}
            </motion.span>
          ))}
        </h2>
      </motion.div>

      {/* 3D Carousel — fades + scales in on scroll */}
      <motion.div
        className="relative z-10 w-full flex items-center justify-center pointer-events-none"
        style={{ height: carouselH, perspective: "3000px" }}
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.9,
          ease: [0.25, 0.46, 0.45, 0.94],
          delay: 0.2,
        }}
      >
        {/* Tilted 3D World */}
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{
            transform: `translateX(${isMobile ? "20px" : "80px"}) rotateX(-21deg) rotateZ(-16deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          {/* Rotating Ring */}
          <motion.div
            className="relative flex items-center justify-center"
            style={{ transformStyle: "preserve-3d" }}
            animate={{ rotateY: [0, -360] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            {images.map((src, i) => {
              const angle = (i / totalImages) * 360;
              return (
                <div
                  key={i}
                  className="absolute"
                  style={{
                    width: imgW,
                    height: imgH,
                    marginLeft: -imgW / 2,
                    marginTop: -imgH / 2,
                    transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                    transformStyle: "preserve-3d",
                  }}
                >
                  <img
                    src={src}
                    alt={`Work ${i}`}
                    className="w-full h-full object-cover opacity-[0.9]"
                    style={{ backfaceVisibility: "visible" }}
                  />
                </div>
              );
            })}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
