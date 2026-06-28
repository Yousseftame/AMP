import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';

const titleContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } },
};
const titleLine: Variants = {
  hidden: { opacity: 0, y: 44 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const services = [
  {
    title: "What kind of clients do you work with?",
    description:
      "We work with brands at every stage—from startups building their identity for the first time to established regional enterprises looking to reposition or scale. If you have an audience you need to reach, we have the tools to get you there.",
  },
  {
    title: "Do you handle projects end to end, or just specific parts?",
    description:
      "Both. Some clients come to us for a full-service engagement, covering everything from strategy through delivery. Others bring us in for a specific phase, such as a production shoot, a paid media campaign, or a rebrand. Every project is tailored to your actual needs.",
  },
  {
    title: "How long does a typical campaign take to launch?",
    description:
      "It depends on the scope. A focused social media campaign can be live within two to three weeks, while a full branding and production project typically takes eight to twelve weeks. We'll provide a realistic timeline during our first conversation.",
  },
  {
    title: "Do you work in Arabic as well as English",
    description:
      "Yes. We create bilingual content from the ground up—not as a translation afterthought. Our creative and copywriting teams work in both Arabic and English from day one, ensuring the messaging resonates naturally with regional audiences.",
  },

  {
    title: "Where do you operate?",
    description:
      "We're based in the region and work across the Middle East and North Africa. We've also partnered with international brands entering the Arab market, providing localization, production, and distribution under one roof.",
  },
  {
    title: "What's included in your production service?",
    description:
      "Our production service covers everything from pre-production through final delivery, including concept development, casting, location scouting, directing, filming, editing, color grading, and sound design. We manage the entire process so you don't have to coordinate multiple vendors.",
  },
];

export default function ServicesSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#2B3133] relative w-full py-24 px-[13%] overflow-hidden">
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

      <div className="relative z-10 w-full flex flex-col gap-16">
        {/* Title — staggered lines animate on scroll */}
        <motion.h2
          className="text-white text-[40px] md:text-[56px] lg:text-[64px] xl:text-[72px] leading-[1.1] font-normal tracking-tight"
          variants={titleContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          {["Before", "You Ask?"].map((line, i) => (
            <motion.span key={i} variants={titleLine} className="block">
              {line}
            </motion.span>
          ))}
        </motion.h2>

        {/* List */}
        <div className="flex flex-col w-full">
          {services.map((service, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`group flex flex-col border-white/70 transition-all duration-300 ${
                  index === 0
                    ? "border-t-[1.5px] border-b-[1.5px]"
                    : "border-b-[1.5px]"
                }`}
              >
                {/* Accordion Header */}
                <div
                  onClick={() => toggleAccordion(index)}
                  className="flex items-center justify-between py-6 md:py-8 cursor-pointer w-full"
                >
                  <h3 className="text-white group-hover:text-white/70 transition-colors duration-300 text-2xl md:text-3xl lg:text-[32px] font-normal tracking-tight">
                    {service.title}
                  </h3>
                  <ArrowRight
                    size={32}
                    strokeWidth={1.5}
                    className={`text-white transition-transform duration-300 ${
                      isOpen ? "rotate-90" : "-rotate-45 group-hover:rotate-0"
                    }`}
                  />
                </div>

                {/* Accordion Body */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pr-12 md:pr-32">
                        <p className="text-white/70 text-lg leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom Text and CTA */}
        <div className="flex flex-col gap-8 mt-4 w-full max-w-[650px]">
          <p className="text-white/90 text-[15px] font-normal leading-[1.3] tracking-tighter">
            Great brands don't whisper. AMP turns up the signal — with strategy,
            creative, and production that cuts through the noise and actually
            connects. We are a full-service creative and media agency. That
            means we don't hand you a strategy deck and disappear — we stay in
            it, from concept through campaign, through content, through results.
            Our team thinks in briefs, works in stories, and measures in
            outcomes. If your brand is ready to move faster, reach further, and
            land harder — this is where that starts.
          </p>
          <div className="flex items-center gap-[1px] group cursor-pointer w-fit">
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
          </div>
        </div>
      </div>
    </section>
  );
}
