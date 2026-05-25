"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Phone } from "lucide-react"
import { motion, useReducedMotion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"
import { ShinySpan } from "@/components/how-it-works"


const languages = [
  { flag: "🇩🇪", name: "German", levels: "All levels" },
  { flag: "🇫🇷", name: "French", levels: "All levels" },
  { flag: "🇬🇧", name: "English", levels: "All levels" },
]

const rotatingWords = ["Fluency", "Confidence", "Certification", "Future", "Excellence"]

const SPARKLE_PATH =
  "M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"

function SparkleSVG({ id }: { id: string }) {
  return (
    <svg
      id={id}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      style={{ position: "absolute", width: "100%", height: "100%", top: 0, left: 0 }}
    >
      <defs>
        <filter id={`shine-${id}`}><feGaussianBlur stdDeviation="3" /></filter>
        <mask id={`mask-${id}`}><path d={SPARKLE_PATH} fill="white" /></mask>
        <radialGradient id={`g1-${id}`} cx="50" cy="66" fx="50" fy="66" r="30"
          gradientTransform="translate(0 35) scale(1 0.5)" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="black" stopOpacity="0.3" />
          <stop offset="50%" stopColor="black" stopOpacity="0.1" />
          <stop offset="100%" stopColor="black" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`g2-${id}`} cx="55" cy="20" fx="55" fy="20" r="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="white" stopOpacity="0.3" />
          <stop offset="50%" stopColor="white" stopOpacity="0.1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`g3-${id}`} cx="85" cy="50" fx="85" fy="50" r="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="white" stopOpacity="0.3" />
          <stop offset="50%" stopColor="white" stopOpacity="0.1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`g5-${id}`} x1="50" y1="90" x2="50" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="black" stopOpacity="0.2" />
          <stop offset="40%" stopColor="black" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g>
        <path d={SPARKLE_PATH} fill="var(--sparkle-fill)" />
        <path d={SPARKLE_PATH} fill={`url(#g1-${id})`} />
        <path d={SPARKLE_PATH} fill="none" stroke="white" opacity="0.25"
          strokeWidth="3" filter={`url(#shine-${id})`} mask={`url(#mask-${id})`} />
        <path d={SPARKLE_PATH} fill={`url(#g2-${id})`} />
        <path d={SPARKLE_PATH} fill={`url(#g3-${id})`} />
        <path d={SPARKLE_PATH} fill={`url(#g5-${id})`} />
      </g>
    </svg>
  )
}

function SparkleLoader() {
  return (
    <div
      className="sparkle-loader"
      style={{
        ["--sparkle-fill" as string]: "oklch(0.88 0.18 125)",
        ["--sparkle-shine" as string]: "oklch(0.92 0.2 125)",
      } as React.CSSProperties}
    >
      <style>{`
        .sparkle-loader {
          width: 52px; height: 52px;
          position: relative;
          filter: drop-shadow(0 0 8px var(--sparkle-shine));
          flex-shrink: 0;
        }
        .sparkle-loader svg { width: 52px; height: 52px; }
        #spark-one   { animation: spark-one   1s linear infinite; }
        #spark-two   { animation: spark-two   1s linear infinite 0.33s; opacity: 0; }
        #spark-three { animation: spark-three 1s linear infinite 0.66s; opacity: 0; }
        @keyframes spark-one {
          0%   { transform: scale(0.5) translateY(-100px); opacity: 0; }
          25%  { transform: scale(0.75) translateY(-50px); opacity: 1; }
          50%  { transform: scale(1) translateY(0px);      opacity: 1; }
          75%  { transform: scale(0.5) translateY(25px);   opacity: 1; }
          100% { transform: scale(0) translateY(50px);     opacity: 0; }
        }
        @keyframes spark-two {
          0%   { transform: scale(0.5) rotateZ(-10deg) translateY(-100px) translateX(-50px); opacity: 0; }
          25%  { transform: scale(1)   rotateZ(-5deg)  translateY(-50px)  translateX(-25px); opacity: 1; }
          50%  { transform: scale(1)   rotateZ(0deg)   translateY(0px)    translateX(-12px); opacity: 1; }
          75%  { transform: scale(0.5) rotateZ(5deg)   translateY(25px)   translateX(0px);  opacity: 1; }
          100% { transform: scale(0)   rotateZ(10deg)  translateY(50px)   translateX(12px); opacity: 0; }
        }
        @keyframes spark-three {
          0%   { transform: scale(0.5) rotateZ(10deg)  translateY(-100px) translateX(50px);  opacity: 0; }
          25%  { transform: scale(1)   rotateZ(5deg)   translateY(-50px)  translateX(25px);  opacity: 1; }
          50%  { transform: scale(1)   rotateZ(0deg)   translateY(0px)    translateX(12px);  opacity: 1; }
          75%  { transform: scale(0.5) rotateZ(-5deg)  translateY(25px)   translateX(0px);   opacity: 1; }
          100% { transform: scale(0)   rotateZ(-10deg) translateY(50px)   translateX(-12px); opacity: 0; }
        }
      `}</style>
      <SparkleSVG id="spark-one"   />
      <SparkleSVG id="spark-two"   />
      <SparkleSVG id="spark-three" />
    </div>
  )
}

export function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const [wordIndex, setWordIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((i) => (i + 1) % rotatingWords.length)
    }, 2200)
    return () => clearInterval(interval)
  }, [])

  const fadeUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  }

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      <div className="flex-1 flex items-center justify-center pt-28 lg:pt-32 pb-40 sm:pb-32">
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          {/* Badge */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-medium mb-6"
          >
            📍 Gafsa, Tunisia
          </motion.div>

          {/* H1 + Sparkle */}
          <motion.div
            initial={shouldReduceMotion ? {} : fadeUp.initial}
            animate={fadeUp.animate}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative inline-flex items-start justify-center w-full mb-6"
          >
            <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-display text-balance leading-[1.1]">
              <span className="text-gradient-lime">Level Up</span>
              <br />
              <span className="text-foreground">Your </span>
              <span
                className="inline-block relative align-bottom overflow-hidden"
                style={{ minWidth: "3ch" }}
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={rotatingWords[wordIndex]}
                    initial={{ y: 40, opacity: 0, filter: "blur(6px)" }}
                    animate={{ y: 0,  opacity: 1, filter: "blur(0px)" }}
                    exit={{   y: -40, opacity: 0, filter: "blur(6px)" }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block whitespace-nowrap"
                  >
                    <ShinySpan speed={4}>{rotatingWords[wordIndex]}</ShinySpan>
                  </motion.span>

                </AnimatePresence>
              </span>
            </h1>

            {/* Sparkle floated to the right */}
            {!shouldReduceMotion && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.8, ease: "backOut" }}
                className="absolute -right-4 sm:-right-8 top-0 hidden sm:block"
              >
                <SparkleLoader />
              </motion.div>
            )}

          </motion.div>


          <motion.p
            initial={shouldReduceMotion ? {} : fadeUp.initial}
            animate={fadeUp.animate}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty leading-relaxed px-2"
          >
            Learn German, French, or English at Next Level Gafsa — with expert instructors, flexible schedules,
            and proven results from A1 all the way to B2.
          </motion.p>

          {/* Language pills */}
          <motion.div
            initial={shouldReduceMotion ? {} : fadeUp.initial}
            animate={fadeUp.animate}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-3 mb-10"
          >
            {languages.map((lang) => (
              <div
                key={lang.name}
                className="group relative flex flex-col items-start gap-2 px-4 py-2.5 rounded-xl border border-border bg-card/60 backdrop-blur-sm
                  transition-all duration-300 ease-in-out
                  hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1 hover:bg-card/80"
              >
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-border group-hover:bg-primary group-hover:animate-pulse transition-all duration-300" />
                <div className="flex items-center gap-2">
                  <span className="text-xl">{lang.flag}</span>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-foreground leading-tight group-hover:text-primary transition-colors duration-300">{lang.name}</p>
                    <p className="text-[10px] text-muted-foreground group-hover:opacity-100 opacity-60 transition-opacity duration-300">{lang.levels}</p>
                  </div>
                </div>
                <div className="h-0.5 w-0 bg-primary rounded-full group-hover:w-full transition-all duration-300 ease-in-out" />
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={shouldReduceMotion ? {} : fadeUp.initial}
            animate={fadeUp.animate}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <Button
              size="xl"
              rounded="full"
              className="gap-2 w-full sm:w-auto"
              onClick={() => window.open("https://docs.google.com/forms/d/e/1FAIpQLScOMFJCR1oshu6mYc5TO3jhLfbHzo6RRUN5awLTmhAwKfyVng/viewform", "_blank")}
            >
              Enroll Now
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="xl"
              rounded="full"
              className="gap-2 bg-transparent w-full sm:w-auto"
              onClick={() => window.open("tel:+21652281289")}
            >
              <Phone className="w-4 h-4" />
              52 281 289
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Bottom trust bar */}
      <motion.div
        initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="absolute bottom-0 left-0 right-0 py-6 sm:py-8 border-t border-border/30 bg-background/80 backdrop-blur-sm"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs sm:text-sm text-muted-foreground/60 mb-3">
            Trusted by students across Gafsa
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm sm:text-base font-semibold text-muted-foreground/50">
            <span>🎓 Professional Instructors</span>
            <span>📅 Flexible Schedules</span>
            <span>✅ Certified Levels</span>
            <span>🌍 3 Languages</span>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
