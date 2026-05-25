"use client"

import { useState } from "react"
import { motion, useReducedMotion, AnimatePresence } from "framer-motion"
import { X, Calendar, ExternalLink, FileText, Play, ImageIcon } from "lucide-react"

export type NewsItem = {
  id: number
  title: string
  date: string
  category: "announcement" | "event" | "offer" | "update"
  summary: string
  content: string
  type: "image" | "video" | "pdf" | "text"
  mediaUrl?: string
  thumbnail?: string
}

const newsItems: NewsItem[] = [
  {
    id: 1,
    title: "🎓 New German BAC Prep Course — Enroll Now!",
    date: "May 10, 2026",
    category: "announcement",
    summary: "Special intensive BAC preparation course for German starting this June. Limited spots available.",
    content: "We're launching a new intensive BAC German preparation course starting June 2026. Classes run 6 days a week with small group sizes to ensure every student gets personal attention. Our pass rate last year was over 90%. Contact us at 52 281 289 to reserve your spot before it fills up.",
    type: "text",
  },
  {
    id: 2,
    title: "📅 Summer Schedule 2026 Is Live",
    date: "May 5, 2026",
    category: "update",
    summary: "Our summer timetable is now available. Morning, afternoon, and evening slots for all languages.",
    content: "The full summer 2026 schedule is now available. We offer morning sessions from 8AM, afternoon from 2PM, and evening from 6PM. All three languages — German, French, and English — are available across all time slots. Visit us or call to book your preferred schedule.",
    type: "text",
  },
  {
    id: 3,
    title: "🏆 Special Offer — First Week Free!",
    date: "April 28, 2026",
    category: "offer",
    summary: "Try any course for free for the first week. No commitment, no payment needed to start.",
    content: "For a limited time, new students can attend their first full week of any course completely free. This includes all materials and access to our learning resources. This offer is valid for German A1, French beginner, and English all levels. Call 52 281 289 or fill out the enrollment form to claim your free week.",
    type: "text",
  },
  {
    id: 4,
    title: "📸 End of Season Ceremony — Class of Spring 2026",
    date: "April 15, 2026",
    category: "event",
    summary: "We celebrated our Spring 2026 graduates! Proud of every student who leveled up.",
    content: "Last week we held our Spring 2026 end-of-season ceremony. Students from our German, French, and English courses received their certificates. It was an amazing evening full of energy and pride. A huge congratulations to everyone who completed their level this season — you all worked incredibly hard.",
    type: "text",
  },
]

const categoryColors: Record<NewsItem["category"], string> = {
  announcement: "bg-primary/20 text-primary border-primary/30",
  event: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  offer: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  update: "bg-purple-500/20 text-purple-400 border-purple-500/30",
}

const categoryLabels: Record<NewsItem["category"], string> = {
  announcement: "Announcement",
  event: "Event",
  offer: "Offer",
  update: "Update",
}

function NewsModal({ item, onClose }: { item: NewsItem; onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          className="relative z-10 w-full max-w-lg bg-card border border-border rounded-2xl overflow-hidden shadow-2xl"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
        >
          {/* Media area */}
          {item.mediaUrl && item.type === "image" && (
            <div className="w-full aspect-video bg-muted overflow-hidden">
              <img src={item.mediaUrl} alt={item.title} className="w-full h-full object-cover" />
            </div>
          )}
          {item.mediaUrl && item.type === "video" && (
            <div className="w-full aspect-video bg-black">
              <video src={item.mediaUrl} controls className="w-full h-full" />
            </div>
          )}
          {item.mediaUrl && item.type === "pdf" && (
            <div className="w-full p-4 bg-muted flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <FileText className="w-5 h-5" />
                PDF Document
              </div>
              <a
                href={item.mediaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs text-primary hover:underline"
              >
                Open <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}

          {/* Content */}
          <div className="p-6">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex-1">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium border ${categoryColors[item.category]} mb-2`}>
                  {categoryLabels[item.category]}
                </span>
                <h3 className="text-lg font-bold text-foreground leading-snug">{item.title}</h3>
              </div>
              <button
                onClick={onClose}
                className="flex-shrink-0 w-8 h-8 rounded-full bg-muted hover:bg-muted/80 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
              <Calendar className="w-3.5 h-3.5" />
              {item.date}
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">{item.content}</p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export function News() {
  const shouldReduceMotion = useReducedMotion()
  const [selected, setSelected] = useState<NewsItem | null>(null)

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
            Latest <span className="text-gradient-lime">News</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Stay up to date with everything happening at Next Level Gafsa
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {newsItems.map((item, index) => (
            <motion.button
              key={item.id}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              onClick={() => setSelected(item)}
              className="text-left p-5 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-primary/30 transition-all duration-200 cursor-pointer group"
            >
              {/* Type icon */}
              <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                {item.type === "image" && <ImageIcon className="w-4 h-4 text-primary" />}
                {item.type === "video" && <Play className="w-4 h-4 text-primary" />}
                {item.type === "pdf" && <FileText className="w-4 h-4 text-primary" />}
                {item.type === "text" && <FileText className="w-4 h-4 text-primary" />}
              </div>

              {/* Category */}
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium border ${categoryColors[item.category]} mb-3`}>
                {categoryLabels[item.category]}
              </span>

              {/* Title */}
              <h3 className="text-sm font-semibold text-foreground mb-2 leading-snug group-hover:text-primary transition-colors">
                {item.title}
              </h3>

              {/* Summary */}
              <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-2 mb-4">
                {item.summary}
              </p>

              {/* Date */}
              <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground/60">
                <Calendar className="w-3 h-3" />
                {item.date}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selected && <NewsModal item={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
