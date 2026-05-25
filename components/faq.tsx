"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "What languages do you teach at Next Level Gafsa?",
    answer: "We teach German (BAC, A1, A2, B1, B2), French, and English. German is our most popular course with the widest range of levels offered.",
  },
  {
    question: "Do I need any prior knowledge to enroll?",
    answer: "No prior knowledge is needed! We accept complete beginners at A1. If you already have some experience, we'll assess your level and place you in the right class.",
  },
  {
    question: "What's the difference between group and private classes?",
    answer: "Group classes are more affordable and let you practice with peers — great for building conversational confidence. Private lessons are one-on-one with an instructor, ideal for faster progress or specific goals.",
  },
  {
    question: "What are the center's opening hours?",
    answer: "We're open Monday to Friday from 8AM to 8PM, and Saturday from 8AM to 12PM. We are closed on Sundays.",
  },
  {
    question: "Where is the center located?",
    answer: "We're located on the 4th floor of IMM FABIO, across from Lycée Houcine Bouzayen (mixte) in Gafsa, Tunisia. You can find us on Google Maps — link in the footer.",
  },
  {
    question: "How do I register?",
    answer: "You can register online using our registration form (link in the footer), call us at 52 281 289, or visit us directly at the center. We'll guide you through everything.",
  },
]

export function FAQ() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="faq" className="relative py-24 lg:py-32 border-t border-border">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-display mb-4">
            Frequently asked <span className="text-gradient-lime">questions</span>
          </h2>
          <p className="text-muted-foreground">Everything you need to know about Next Level Gafsa</p>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border rounded-xl px-6 bg-card/30"
              >
                <AccordionTrigger className="text-left text-foreground hover:text-primary hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
