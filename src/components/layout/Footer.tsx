import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#FAFAFA] relative w-full pt-16 pb-12 px-[8%] md:px-[13%] overflow-hidden flex flex-col">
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
        {/* Top Border */}
        <div className="w-full border-t-[2px] border-[#1E2325] mb-20" />

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-32">
          {/* Navigate */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            <h4 className="text-[#1E2325] text-[15px] font-semibold tracking-widest uppercase">
              NAVIGATE
            </h4>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href="#"
                  className="text-[#1E2325] hover:opacity-70 transition-opacity text-[17px]"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#1E2325] hover:opacity-70 transition-opacity text-[17px]"
                >
                  Our Services
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#1E2325] hover:opacity-70 transition-opacity text-[17px]"
                >
                  Work
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#1E2325] hover:opacity-70 transition-opacity text-[17px]"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            <h4 className="text-[#1E2325] text-[15px] font-semibold tracking-widest uppercase">
              SOCIAL
            </h4>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href="#"
                  className="text-[#1E2325] hover:opacity-70 transition-opacity text-[17px]"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#1E2325] hover:opacity-70 transition-opacity text-[17px]"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#1E2325] hover:opacity-70 transition-opacity text-[17px]"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#1E2325] hover:opacity-70 transition-opacity text-[17px]"
                >
                  X
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4 lg:col-span-3">
            <h4 className="text-[#1E2325] text-[15px] font-semibold tracking-widest uppercase">
              CONTACT
            </h4>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href="#"
                  className="text-[#1E2325] hover:opacity-70 transition-opacity text-[17px]"
                >
                  hello@Amp.com
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#1E2325] hover:opacity-70 transition-opacity text-[17px]"
                >
                  +1 0000 0000 000
                </a>
              </li>
              <li className="mt-1">
                <p className="text-[#1E2325] text-[17px] leading-tight max-w-[180px]">
                  Cairo,Egypt
                </p>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-4 lg:col-span-5 lg:pl-10">
            <h4 className="text-[#1E2325] text-[15px] font-semibold tracking-widest uppercase">
              NEWSLETTER
            </h4>
            <p className="text-[#1E2325] text-[17px] leading-[1.4] max-w-[380px]">
              The signal, straight to your inbox. Strategy, creative thinking,
              and industry moves curated by AMP, delivered when it
              matters.{" "}
            </p>
            <div className="mt-4 relative w-full max-w-[380px]">
              <input
                type="email"
                placeholder="Fill your email address"
                className="w-full bg-transparent border-b-[2px] border-[#1E2325] pb-3 pr-8 text-[#1E2325] placeholder:text-[#1E2325] focus:outline-none transition-colors text-[17px]"
              />
              <button className="absolute right-0 top-0 text-[#1E2325] hover:opacity-70 transition-opacity">
                <ArrowUpRight size={24} strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="w-full flex justify-between items-center">
          <p className="text-[#1E2325] text-[16px]">
            © 2026 AMP - All right reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
