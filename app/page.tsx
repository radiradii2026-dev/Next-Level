"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { VideoGallery } from "@/components/video-gallery"
import { HowItWorks } from "@/components/how-it-works"
import { UseCases } from "@/components/use-cases"
import { Stats } from "@/components/stats"
import { Testimonials } from "@/components/testimonials"
import { Pricing } from "@/components/pricing"
import { FAQ } from "@/components/faq"
import { QuickStart } from "@/components/quick-start"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="relative z-0 min-h-screen bg-background overflow-x-hidden">

      {/* Glow — top center, animated pulse */}
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[1200px] -z-10 bg-primary pointer-events-none"
        style={{
          maskImage: "radial-gradient(ellipse 50% 50% at 50% 0%, rgb(0 0 0 / 0.75), transparent)",
        }}
        animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.08, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      <Navbar />

      <Hero />
      <VideoGallery />
      <HowItWorks />
      <UseCases />
      <Stats />
      <Testimonials />
      <Pricing />
      <FAQ />
      <QuickStart />
      <FinalCTA />
      <Footer />
    </main>
  )
}
