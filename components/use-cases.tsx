"use client"

import { motion, useReducedMotion } from "framer-motion"
import {
  BookOpen, GraduationCap, Globe, Users, Clock, Star,
  MessageCircle, Award, Briefcase, Heart, Lightbulb, Target
} from "lucide-react"

const cards = [
  { category: "German", question: "Start from zero with A1 and progress all the way to B2.", icon: BookOpen },
  { category: "French", question: "Conversational French for school, work, or travel.", icon: Globe },
  { category: "English", question: "Business English, everyday communication, exam prep.", icon: Briefcase },
  { category: "BAC Prep", question: "Dedicated BAC preparation for German — pass with confidence.", icon: GraduationCap },
  { category: "Group Classes", question: "Learn with peers in small groups for an affordable price.", icon: Users },
  { category: "Private Lessons", question: "One-on-one sessions focused entirely on your goals.", icon: Star },
  { category: "Flexible Hours", question: "Morning, afternoon, or evening — we fit your schedule.", icon: Clock },
  { category: "Certified Levels", question: "Officially recognized A1, A2, B1, B2 level progression.", icon: Award },
  { category: "Speaking Focus", question: "Real conversations from day one, not just grammar drills.", icon: MessageCircle },
  { category: "All Ages", question: "Students, professionals, and adults all welcome.", icon: Heart },
  { category: "Small Groups", question: "Intimate class sizes for maximum attention per student.", icon: Lightbulb },
  { category: "Goal-Oriented", question: "Whether it's travel, work, or exams — we tailor your path.", icon: Target },
]

const allCards = [...cards, ...cards]

function CourseCard({ card }: { card: typeof cards[0] }) {
  const Icon = card.icon
  return (
    <div className="group relative flex-shrink-0 w-64 sm:w-80 p-4 sm:p-5 bg-card border border-border rounded-xl transition-all duration-300 cursor-default hover:border-primary/50 hover:bg-card/80 hover:shadow-[0_0_30px_-5px] hover:shadow-primary/20 hover:-translate-y-1 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />
      <div className="relative flex items-center gap-2 mb-2 sm:mb-3">
        <div className="p-1.5 rounded-md bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
          <Icon className="w-4 h-4" />
        </div>
        <span className="text-xs font-semibold text-primary uppercase tracking-wider">{card.category}</span>
      </div>
      <p className="relative text-xs sm:text-sm text-foreground leading-relaxed">{card.question}</p>
    </div>
  )
}

export function UseCases() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="features" className="relative py-12 sm:py-20 overflow-hidden">
      <div
        className="absolute inset-0 -z-10 bg-primary/25"
        style={{
          maskImage: "radial-gradient(ellipse 55% 55%, rgb(0 0 0 / 0.75), transparent)",
          WebkitMaskImage: "radial-gradient(ellipse 55% 55%, rgb(0 0 0 / 0.75), transparent)",
        }}
      />

      <div className="text-center mb-8 sm:mb-12 px-4">
        <motion.h2
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4"
        >
          What would you like to <span className="text-gradient-lime">learn?</span>
        </motion.h2>
        <motion.p
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto"
        >
          From complete beginners to advanced — we have a course for every goal
        </motion.p>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="mb-4">
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex gap-3 sm:gap-4 animate-marquee"
            style={{ width: "fit-content" }}
          >
            {allCards.map((card, i) => (
              <CourseCard key={`row1-${i}`} card={card} />
            ))}
          </motion.div>
        </div>

        <div>
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex gap-3 sm:gap-4 animate-marquee"
            style={{ width: "fit-content", animationDirection: "reverse", animationDuration: "70s" }}
          >
            {[...allCards].reverse().map((card, i) => (
              <CourseCard key={`row2-${i}`} card={card} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
