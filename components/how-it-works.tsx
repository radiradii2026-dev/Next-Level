"use client"

import { motion, useReducedMotion, useMotionValue, useAnimationFrame, useTransform } from "framer-motion"
import { BookOpen, Users, Clock, Award } from "lucide-react"

const steps = [
  {
    icon: BookOpen,
    title: "Choose Your Language",
    description: "Pick from German (A1–B2), French, or English. We offer group and private classes to fit every goal.",
  },
  {
    icon: Award,
    title: "Get Level-Tested",
    description: "Not sure where to start? We'll assess your current level and place you in the right class for fast progress.",
  },
  {
    icon: Users,
    title: "Join a Group or Go Private",
    description: "Choose affordable group sessions or one-on-one private lessons — whatever fits your pace and budget.",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Morning or evening, weekday or Saturday — we work around your life. Classes run Mon–Fri 8AM–8PM and Sat 8AM–12PM.",
  },
]

/* ── Shiny span — wraps any word/phrase with a sweeping shine ── */
export function ShinySpan({ children, speed = 3 }: { children: React.ReactNode; speed?: number }) {
  const progress = useMotionValue(0)
  const elapsedRef = { current: 0 }
  const lastRef = { current: null as number | null }

  useAnimationFrame((time) => {
    if (lastRef.current === null) { lastRef.current = time; return }
    elapsedRef.current += time - lastRef.current
    lastRef.current = time
    const cycle = speed * 1000
    const p = (elapsedRef.current % cycle) / cycle
    progress.set(p * 100)
  })

  const bgPos = useTransform(progress, (p) => `${150 - p * 2}% center`)

  return (
    <motion.span
      style={{
        backgroundImage:
          "linear-gradient(120deg, oklch(0.55 0 0) 0%, oklch(0.55 0 0) 30%, oklch(0.95 0.2 125) 48%, oklch(1 0.05 125) 50%, oklch(0.95 0.2 125) 52%, oklch(0.55 0 0) 70%, oklch(0.55 0 0) 100%)",
        backgroundSize: "200% auto",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        display: "inline",
        backgroundPosition: bgPos as any,
      }}
    >
      {children}
    </motion.span>
  )
}

export function HowItWorks() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="how-it-works" className="relative py-24 lg:py-32 border-t border-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-display mb-4">
            How it <ShinySpan>works</ShinySpan>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Start speaking a new language in four simple steps</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              whileHover={shouldReduceMotion ? {} : { y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
              className="group relative text-center p-5 rounded-2xl border border-border bg-card/40
                transition-colors duration-300
                hover:border-primary/40 hover:bg-card/80 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="relative inline-block mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20
                  group-hover:bg-primary/20 group-hover:border-primary/40 transition-all duration-300">
                  <step.icon className="w-7 h-7 text-primary" />
                </div>
                <div className="absolute -top-2 -left-2 w-7 h-7 rounded-full bg-primary text-background flex items-center justify-center text-xs font-bold
                  group-hover:scale-110 transition-transform duration-300">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              <div className="mt-4 h-0.5 w-0 bg-primary rounded-full mx-auto group-hover:w-3/4 transition-all duration-300 ease-in-out" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
