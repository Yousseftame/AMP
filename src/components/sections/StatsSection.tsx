import React from 'react';
import { motion, type Variants } from 'framer-motion';

const titleContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};
const titleLine: Variants = {
  hidden: { opacity: 0, y: 44 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const stats = [
  {
    number: "200+",
    label: "Campaigns Amplified",
    description:
      "From product launches to full brand rollouts, every campaign we've delivered was built around a clear objective — and measured against one.",
  },
  {
    number: "50%",
    label: "Average ROI Increase",
    description:
      "We combine data, creative, and platform fluency to make budgets work harder. Numbers don't lie, and ours consistently move in the right direction.",
  },
  {
    number: "100+",
    label: "Brands Transformed",
    description:
      "Startups finding their voice. Established names finding new audiences. Every brand we touch leaves louder than it arrived.",
  },
];

export default function StatsSection() {
  return (
    <section className="bg-[#FAFAFA] relative w-full py-24 px-[13%] overflow-hidden">
      {/* Noise Texture */}
      <div
        className="absolute inset-0 z-0 opacity-[0.4] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')",
          backgroundRepeat: "repeat",
          backgroundSize: "200px 200px",
        }}
      />

      <div className="relative z-10 w-full flex flex-col">
        {/* Title — staggered lines on scroll */}
        <motion.h2
          className="text-[#1E2325] text-[40px] md:text-[56px] lg:text-[64px] xl:text-[72px] leading-[1.1] font-normal tracking-tight max-w-[800px] mb-24 md:mb-32"
          variants={titleContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {["Brands That Signal.", "Results That Stick."].map((line, i) => (
            <motion.span key={i} variants={titleLine} className="block">
              {line}
            </motion.span>
          ))}
        </motion.h2>

        {/* Stats Grid */}
        <div className="flex flex-col w-full">
          {/* Numbers row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 pb-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                className="flex flex-col gap-3"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.15,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
              >
                <span className="font-['Playfair_Display'] italic text-[64px] md:text-[72px] lg:text-[84px] text-[#1E2325] leading-none tracking-tight">
                  {stat.number}
                </span>
                <span className="text-[#1E2325]/80 text-[15px] font-medium tracking-tight">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Animated divider line — draws left→right when section enters view */}
          <motion.div
            className="w-full h-[1.5px] bg-[#1E2325]/50 origin-left mb-8"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
          />

          {/* Descriptions row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 pt-0">
            {stats.map((stat, i) => (
              <motion.p
                key={i}
                className="text-[#1E2325] text-[15px] leading-[1.5] tracking-tight pr-4 lg:pr-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: 0.4 + i * 0.1,
                  ease: "easeOut",
                }}
              >
                {stat.description}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
