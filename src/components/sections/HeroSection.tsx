import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';

// Line container — staggers its children
const lineVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// Individual word — blurs + rises in
const wordVariants: Variants = {
  hidden: { opacity: 0, y: 36, filter: 'blur(12px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

function AnimatedLine({
  text,
  delay,
  className,
}: {
  text: string;
  delay: number;
  className?: string;
}) {
  const words = text.split(' ');
  return (
    <motion.span
      className={`block ${className ?? ''}`}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.1,
            delayChildren: delay,
          },
        },
      }}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={wordVariants}
          className="inline-block mr-[0.25em]"
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}

export default function HeroSection() {
  // Splash finishes at ~2.8s; slide-up animation ends ~3.5s
  const HERO_START = 3.5;
  // Line 1 has 3 words: stagger 0.1s each + 0.6s per word ≈ 0.9s total
  const LINE2_START = HERO_START + 0.9;

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#FAFAFA_0%,#E6E7E8_10%,#C4C7C8_20%,#959B9D_30%,#5D6467_40%,#394043_50%,#2D3336_60%,#2B3133_75%,#2B3133_100%)] px-4">
      {/* Noise Texture Overlay */}
      <div
        className="absolute inset-0 z-0 opacity-[0.15] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')",
          backgroundRepeat: "repeat",
          backgroundSize: "200px 200px",
        }}
      />

      <div className="relative z-10 flex flex-col items-center max-w-5xl mx-auto mt-24">
        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: HERO_START }}
          className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-10"
        >
          <span className="text-xs font-semibold text-white/90 uppercase tracking-widest">
            Stories amplified across the region
          </span>
        </motion.div>

        {/* Heading — line by line wave */}
        <h1 className="text-center text-5xl md:text-7xl lg:text-8xl tracking-tight text-white mb-6">
          <AnimatedLine
            text="We don't make noise"
            delay={HERO_START}
            className="font-semibold mb-1"
          />
          <AnimatedLine
            text="We amplify it."
            delay={LINE2_START}
            className="font-['Playfair_Display'] italic font-light tracking-wide"
          />
        </h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: LINE2_START + 0.8 }}
          className="text-center text-white/70 max-w-2xl text-lg md:text-xl font-light mb-12 leading-relaxed"
        >
          We produce the ads, the series and the events that the Arab world
          actually talks about — and we're building the team to make more of
          them.
        </motion.p>

        {/* Primary Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: LINE2_START + 1.1 }}
          className="flex items-center gap-[1px] group cursor-pointer mt-4"
        >
          <div className="bg-[#F6F6F6] text-[#1E2325] px-7 h-[52px] rounded-full flex items-center justify-center">
            <span className="text-[17px] font-normal tracking-wide">
              GET STARTED
            </span>
          </div>
          <div className="bg-[#F6F6F6] text-[#1E2325] w-[52px] h-[52px] rounded-full flex items-center justify-center">
            <ArrowRight
              size={26}
              strokeWidth={1.25}
              className="-rotate-45 transition-transform duration-300 group-hover:rotate-0"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
