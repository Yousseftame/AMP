import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className="fixed bottom-10 right-8 z-50 group cursor-pointer"
      style={{
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none',
        transition: 'opacity 0.3s ease',
      }}
    >
      <div className="bg-white w-[48px] h-[48px] rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-300">
        <ArrowRight
          size={22}
          strokeWidth={1.5}
          color="#2B3133"
          className="-rotate-90 transition-transform duration-300 group-hover:-rotate-45"
        />
      </div>
    </button>
  );
}

