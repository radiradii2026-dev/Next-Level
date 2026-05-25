"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Check, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const languages = [
  {
    flag: "🇩🇪",
    name: "German",
    levels: ["BAC Prep", "A1 — Beginner", "A2 — Elementary", "B1 — Intermediate", "B2 — Upper-Intermediate"],
    options: ["Group classes", "Private lessons"],
    featured: true,
    cta: "Enroll in German",
  },
  {
    flag: "🇫🇷",
    name: "French",
    levels: ["All levels available", "Group classes", "Private lessons"],
    options: ["Flexible scheduling", "Certified instructors"],
    featured: false,
    cta: "Enroll in French",
  },
  {
    flag: "🇬🇧",
    name: "English",
    levels: ["All levels available", "Group classes", "Private lessons"],
    options: ["Flexible scheduling", "Certified instructors"],
    featured: false,
    cta: "Enroll in English",
  },
]

const enrollUrl = "https://docs.google.com/forms/d/e/1FAIpQLScOMFJCR1oshu6mYc5TO3jhLfbHzo6RRUN5awLTmhAwKfyVng/viewform"

export function Pricing() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="courses" className="relative py-16 sm:py-24 lg:py-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-display mb-4">
            Our <span className="text-gradient-lime">Courses</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md mx-auto">
            Pick your language, pick your level — we'll take care of the rest. Contact us for current pricing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {languages.map((lang, index) => (
            <motion.div
              key={lang.name}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative p-6 sm:p-8 rounded-2xl border ${
                lang.featured ? "bg-card border-primary/50" : "bg-card/50 border-border"
              }`}
            >
              {lang.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-full whitespace-nowrap">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-4 sm:mb-6">
                <div className="text-4xl mb-3">{lang.flag}</div>
                <h3 className="text-xl font-bold text-foreground mb-1">{lang.name}</h3>
                <p className="text-xs text-muted-foreground">Contact us for pricing details</p>
              </div>

              <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                {lang.levels.map((level) => (
                  <li key={level} className="flex items-start gap-2 sm:gap-3">
                    <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-muted-foreground">{level}</span>
                  </li>
                ))}
                <li className="border-t border-border/50 pt-2 mt-2" />
                {lang.options.map((opt) => (
                  <li key={opt} className="flex items-start gap-2 sm:gap-3">
                    <Check className="w-4 h-4 text-primary/60 flex-shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-muted-foreground/70">{opt}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={lang.featured ? "default" : "outline"}
                size="lg"
                rounded="full"
                className="w-full gap-2"
                onClick={() => window.open(enrollUrl, "_blank")}
              >
                {lang.cta}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={shouldReduceMotion ? {} : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-xs text-muted-foreground mt-8"
        >
          📞 Call <a href="tel:+21652281289" className="text-primary hover:underline">52 281 289</a> to ask about current prices, available groups, and start dates.
        </motion.p>
      </div>
    </section>
  )
}
