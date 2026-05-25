"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Star } from "lucide-react"
import Image from "next/image"

const testimonials = [
  {
    quote: "I started from zero German and after just a few months at Next Level I can hold real conversations. The instructors are incredibly patient and professional.",
    author: "Yasmine B.",
    role: "A1 → A2 Student",
    company: "Gafsa",
    avatar: "/Images/avatar1.png",
  },
  {
    quote: "The BAC German prep course helped me score top marks. Small class sizes mean you actually get attention, not just lectures.",
    author: "Mohamed T.",
    role: "BAC Student",
    company: "Gafsa",
    avatar: "/Images/avatar2.png",
  },
  {
    quote: "Flexible evening hours made it possible to study French while working full-time. Best decision I made this year.",
    author: "Sana K.",
    role: "French Course",
    company: "Gafsa",
    avatar: "/Images/avatar3.png",
  },
]

export function Testimonials() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="relative py-16 sm:py-24 lg:py-32 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-display mb-4">
            Loved by our <span className="text-gradient-lime">students</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Real results from real people in Gafsa
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.author}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-4 sm:p-6 rounded-xl border border-border bg-card/50"
            >
              <div className="flex gap-1 mb-3 sm:mb-4" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 sm:w-4 h-3.5 sm:h-4 fill-primary text-primary" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="text-sm sm:text-base text-foreground mb-4 sm:mb-6">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-full overflow-hidden border border-primary/30 flex-shrink-0">
                  <Image
                    src={t.avatar}
                    alt={t.author}
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-medium text-foreground">{t.author}</p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground">
                    {t.role} · {t.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
