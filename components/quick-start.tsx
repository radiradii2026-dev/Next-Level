"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Phone, MapPin, Clock, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const enrollUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLScOMFJCR1oshu6mYc5TO3jhLfbHzo6RRUN5awLTmhAwKfyVng/viewform"

const contactItems = [
  {
    icon: Phone,
    label: "Call Us",
    value: "52 281 289",
    href: "tel:+21652281289",
  },
  {
    icon: MapPin,
    label: "Find Us",
    value: "4ème étage, IMM FABIO, en face lycée Houcine Bouzayen, Gafsa",
    href: "https://maps.app.goo.gl/zhSonCYX58xE4WTU6",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Fri 8AM–8PM · Sat 8AM–12PM",
    href: null,
  },
]

export function QuickStart() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="contact" className="relative py-16 sm:py-24 lg:py-32 border-t border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-display mb-4">
            Get in <span className="text-gradient-lime">touch</span>
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Have questions? We're here 6 days a week. Call us, visit, or register online.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6 mb-10">
          {contactItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex flex-col items-center text-center p-6 rounded-2xl border border-border bg-card/50
                transition-all duration-300 ease-in-out
                hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-2 hover:bg-card/80"
            >
              {/* Pulse dot */}
              <div className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-border group-hover:bg-primary group-hover:animate-pulse transition-all duration-300" />

              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 mb-4
                group-hover:border-primary/40 group-hover:bg-primary/20 transition-all duration-300">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">{item.label}</p>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300"
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">{item.value}</p>
              )}

              {/* Bottom bar */}
              <div className="mt-4 h-0.5 w-0 bg-primary rounded-full group-hover:w-3/4 transition-all duration-300 ease-in-out" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <Button
            size="xl"
            rounded="full"
            className="gap-2"
            onClick={() => window.open(enrollUrl, "_blank")}
          >
            Register Now
            <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
