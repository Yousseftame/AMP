import {
  useRef,
  useState,
  useEffect,
  type ComponentPropsWithoutRef,
  type FC,
  type ReactNode,
} from "react"
import { motion, MotionValue, useScroll, useTransform } from "motion/react"

import { cn } from "@/lib/utils"

export interface TextRevealProps extends ComponentPropsWithoutRef<"div"> {
  text: string
  children?: ReactNode
}

export const TextReveal: FC<TextRevealProps> = ({ text, children, className }) => {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  })

  const words = text.split(" ")

  // Mobile: plain static white text, no scroll animation, no extra height
  if (isMobile) {
    return (
      <div className={cn("relative z-0 w-full", className)}>
        <div className="w-full px-6 py-16">
          <p className="text-[22px] font-normal leading-[1.3] text-white flex flex-wrap">
            {words.map((word, i) => (
              <span key={i} className="inline-block mr-[0.28em] mb-[0.1em]">{word}</span>
            ))}
          </p>
          {children && <div className="mt-10 w-full">{children}</div>}
        </div>
      </div>
    )
  }

  // Desktop: scroll-driven reveal
  return (
    <div ref={sectionRef} className={cn("relative z-0 h-[200vh]", className)}>
      <div className="sticky top-0 w-full h-[100vh] flex flex-col justify-center overflow-hidden">
        <div className="w-full px-[13%]">
          <p className="text-xl font-normal md:text-2xl lg:text-[28px] xl:text-[32px] leading-[1.15] flex flex-wrap max-w-[55vw]">
            {words.map((word, i) => {
              const start = i / words.length
              const end = start + 1 / words.length
              return (
                <Word key={i} progress={scrollYProgress} range={[start, end]}>
                  {word}
                </Word>
              )
            })}
          </p>
          {children && <div className="mt-10 w-full">{children}</div>}
        </div>
      </div>
    </div>
  )
}

interface WordProps {
  children: ReactNode
  progress: MotionValue<number>
  range: [number, number]
}

const Word: FC<WordProps> = ({ children, progress, range }) => {
  // Extend the input range to [start, end, 1] and clamp output at full opacity
  // so the word permanently stays white once revealed, no matter how far you scroll
  const opacity = useTransform(progress, [range[0], range[1], 1], [0, 1, 1])
  return (
    <span className="relative inline-block mr-[0.28em] mb-[0.1em]">
      {/* Ghost layer — always visible at low opacity */}
      <span className="absolute inset-0 text-white/20 select-none">{children}</span>
      {/* Invisible spacer to hold layout */}
      <span className="invisible">{children}</span>
      {/* Revealed layer */}
      <motion.span
        style={{ opacity }}
        className="absolute inset-0 text-white"
      >
        {children}
      </motion.span>
    </span>
  )
}
