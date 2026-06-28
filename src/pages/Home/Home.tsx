import AboutSection from '@/components/sections/AboutSection'
import HeroSection from '@/components/sections/HeroSection'
import OrbitSection from '@/components/sections/OrbitSection'
import ServicesSection from '@/components/sections/ServicesSection'
import StatsSection from '@/components/sections/StatsSection'
import QuoteSection from '@/components/sections/QuoteSection'
import GallerySection from '@/components/sections/GallerySection'
import Footer from '@/components/layout/Footer'
import React from 'react'

export default function Home() {
  return (
    <div>
          <HeroSection />
          <div id="about"><AboutSection /></div>
          <div id="work"><OrbitSection /></div>
          <div id="services"><ServicesSection /></div>
          <StatsSection />
          <QuoteSection />
          <GallerySection />
          <div id="contact"><Footer /></div>
    </div>
  )
}
