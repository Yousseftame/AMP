import React from 'react';
import { TextReveal } from '../ui/text-reveal';
import { ArrowRight } from 'lucide-react';
import LogoMarquee from './LogoMarquee';

export default function AboutSection() {
  return (
    <section className="bg-[#2B3133] relative w-full">
      {/* Noise Texture — identical to HeroSection */}
      <div
        className="absolute inset-0 z-0 opacity-[0.15] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')",
          backgroundRepeat: "repeat",
          backgroundSize: "200px 200px",
        }}
      />

      <TextReveal
        text="AMP is a creative production house built for the region, turning brand briefs, original series and live events into culture that carries. This sheet sets the identity: three logo directions, one emblem language, a full palette and type system."
        className="relative z-10 w-full"
      >
        <div className="flex items-center gap-[1px] group cursor-pointer w-max relative z-10 mb-16">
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

        <LogoMarquee />
      </TextReveal>
    </section>
  );
}
