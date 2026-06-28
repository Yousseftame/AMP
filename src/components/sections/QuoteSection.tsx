import React from 'react';
import sectionImg from '@/assets/section.png';
import { ArrowUpRight } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';

// Quote word-wave animation
const quoteContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};
const quoteWord: Variants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function QuoteSection() {
  const quoteText = '\u201cAMP didn\'t just run our campaign. They changed the way we think about our audience.\u201d';
  const words = quoteText.split(' ');

  return (
    <section className="flex flex-col md:flex-row w-full min-h-[120vh]">
      {/* Left Side (65%) */}
      <div className="relative w-full md:w-[65%] bg-[#2B3133] flex flex-col px-[8%] md:px-[12%] py-16 md:py-24 overflow-hidden">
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

        {/* Top Content: Quote */}
        <div className="relative z-10 flex flex-col justify-start w-full">
          <div className="flex flex-col gap-10 w-full max-w-3xl">
            {/* Animated quote */}
            <motion.h2
              className="text-white text-[48px] md:text-[56px] lg:text-[72px] leading-[1.1] font-normal tracking-tight w-full"
              variants={quoteContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  variants={quoteWord}
                  className="inline-block mr-[0.22em]"
                >
                  {word}
                </motion.span>
              ))}
            </motion.h2>
            <div className="flex items-center justify-between w-full">
              <span className="text-white/80 text-[13px] font-semibold tracking-widest uppercase">
                AMP
              </span>
              <span className="text-white/80 text-[14px] font-normal tracking-tight">
                June 29, 2026
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Content: Description */}
        <div className="relative z-10 w-full mt-auto pt-24">
          {/* Animated white line draws left→right on scroll */}
          <motion.div
            className="w-full h-[1px] bg-white origin-left mb-6"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.p
            className="text-white/90 text-[15px] font-normal leading-[1.4] tracking-tight max-w-[340px]"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
          >
            AMP is built around one idea: that great marketing isn't loud for
            the sake of it — it's precise, intentional, and designed to
            compound. From the first impression to the final conversion, we
            engineer the signal that keeps your brand moving forward.
          </motion.p>
        </div>
      </div>

      {/* Right Side (35%) */}
      <div className="w-full md:w-[35%] relative min-h-[400px] md:min-h-full">
        <img
          src={sectionImg}
          alt="Section highlight"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
