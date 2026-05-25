"use client"

import { useState, useRef, useEffect } from "react"
import { motion, useReducedMotion, AnimatePresence } from "framer-motion"
import { MapPin, Phone, Clock, Facebook, ExternalLink, X, GraduationCap, Users, CalendarDays, BookOpen, Pause, Play, Volume2, VolumeX } from "lucide-react"

/* ─── Language card data ─────────────────────────────────── */
const highlights = [
  {
    icon: "🇩🇪",
    title: "German — All Levels",
    description: "BAC, A1, A2, B1, and B2. The most comprehensive German program in Gafsa.",
    modal: {
      color: "from-yellow-500/15 to-transparent",
      levels: ["BAC Prep", "A1 — Beginner", "A2 — Elementary", "B1 — Intermediate", "B2 — Upper-Intermediate"],
      teachers: ["Mr. Bilel — 8+ years German instruction", "Ms. Sarra — Certified Goethe-Institut trainer"],
      schedule: [
        "Morning group: Mon / Wed / Fri — 9AM",
        "Evening group: Mon / Wed / Fri — 6PM",
        "Saturday intensive: 9AM – 12PM",
        "Private lessons: flexible by appointment",
      ],
      about:
        "Our German program is the most complete in Gafsa, covering every CEFR level from A1 to B2. Whether you're preparing for the BAC, aiming for a German university, or planning to work abroad — we have the right class for you.",
    },
  },
  {
    icon: "🇫🇷",
    title: "French",
    description: "From beginner to advanced, group or private. Build real fluency.",
    modal: {
      color: "from-blue-500/15 to-transparent",
      levels: ["Beginner", "Elementary", "Intermediate", "Advanced"],
      teachers: ["Ms. Nadia — French literature graduate, 6 years teaching", "Mr. Karim — Bilingual, DELF examiner"],
      schedule: [
        "Morning group: Tue / Thu — 9AM",
        "Evening group: Tue / Thu — 6PM",
        "Weekend sessions available",
        "Private lessons: flexible by appointment",
      ],
      about:
        "French is essential for higher education, government work, and international careers in Tunisia. Our courses focus on real communication — speaking, writing, and understanding — at every level.",
    },
  },
  {
    icon: "🇬🇧",
    title: "English",
    description: "Conversational English, business communication, and exam preparation.",
    modal: {
      color: "from-red-500/15 to-transparent",
      levels: ["Beginner", "Elementary", "Intermediate", "Upper-Intermediate"],
      teachers: ["Mr. Anes — TEFL certified, 5 years experience", "Ms. Rim — Business English specialist"],
      schedule: [
        "Morning group: Mon / Wed — 10AM",
        "Evening group: Mon / Wed — 7PM",
        "Saturday: 9AM – 11AM",
        "Private lessons: flexible by appointment",
      ],
      about:
        "English opens doors worldwide. Our courses cover everyday conversation, business English, and exam preparation. Small class sizes mean you get real speaking practice every session.",
    },
  },
]

type Highlight = typeof highlights[0]

/* ─── Language Modal ─────────────────────────────────────── */
function LanguageModal({ item, onClose }: { item: Highlight; onClose: () => void }) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose() }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [onClose])

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-background/80 backdrop-blur-md" />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-card shadow-2xl"
        >
          <div className={`absolute top-0 left-0 right-0 h-40 bg-gradient-to-b ${item.modal.color} pointer-events-none rounded-t-2xl`} />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-background/70 border border-border text-muted-foreground hover:text-foreground hover:bg-background transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="relative p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-5xl">{item.icon}</span>
              <div>
                <h2 className="text-2xl font-bold text-foreground">{item.title}</h2>
                <p className="text-sm text-muted-foreground mt-0.5">{item.description}</p>
              </div>
            </div>

            {[
              { icon: BookOpen, label: "About", content: <p className="text-sm text-muted-foreground leading-relaxed">{item.modal.about}</p> },
              { icon: GraduationCap, label: "Levels We Teach", content: (
                <div className="flex flex-wrap gap-2">
                  {item.modal.levels.map((l) => (
                    <span key={l} className="px-3 py-1 text-xs font-medium rounded-full border border-primary/30 bg-primary/10 text-primary">{l}</span>
                  ))}
                </div>
              )},
              { icon: Users, label: "Our Teachers", content: (
                <ul className="space-y-2">
                  {item.modal.teachers.map((t) => (
                    <li key={t} className="flex items-start gap-2 text-sm text-muted-foreground"><span className="text-primary mt-1">•</span>{t}</li>
                  ))}
                </ul>
              )},
              { icon: CalendarDays, label: "Class Schedule", content: (
                <ul className="space-y-2">
                  {item.modal.schedule.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-sm text-muted-foreground"><span className="text-primary mt-1">•</span>{s}</li>
                  ))}
                </ul>
              )},
            ].map(({ icon: Icon, label, content }) => (
              <div key={label} className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Icon className="w-4 h-4 text-primary" />
                  <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider">{label}</h3>
                </div>
                {content}
              </div>
            ))}

            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLScOMFJCR1oshu6mYc5TO3jhLfbHzo6RRUN5awLTmhAwKfyVng/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 px-6 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/80 transition-colors"
            >
              Enroll in {item.title.split(" — ")[0]}
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

/* ─── TikTok-style Video Player ──────────────────────────── */
function TikTokVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [showControls, setShowControls] = useState(false)
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const togglePlay = () => {
    if (!videoRef.current) return
    if (playing) {
      videoRef.current.pause()
      setPlaying(false)
    } else {
      videoRef.current.play()
      setPlaying(true)
    }
  }

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!videoRef.current) return
    videoRef.current.muted = !muted
    setMuted(!muted)
  }

  const handleMouseMove = () => {
    setShowControls(true)
    if (hideTimer.current) clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => setShowControls(false), 2000)
  }

  const handleTap = () => {
    togglePlay()
    setShowControls(true)
    if (hideTimer.current) clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => setShowControls(false), 2000)
  }

  useEffect(() => () => { if (hideTimer.current) clearTimeout(hideTimer.current) }, [])

  return (
    <div
      className="relative group"
      style={{ width: "100%", maxWidth: 340 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setShowControls(false)}
    >
      {/* Ambient glow — only on video borders, not bg */}
      <div
        className="absolute -inset-3 rounded-[2.5rem] blur-2xl opacity-60 pointer-events-none z-0"
        style={{
          background: "radial-gradient(ellipse at center, oklch(0.85 0.22 125 / 0.45) 0%, oklch(0.7 0.18 130 / 0.2) 50%, transparent 80%)",
        }}
      />

      {/* Video wrapper */}
      <div className="relative z-10 rounded-3xl overflow-hidden border border-white/10 shadow-2xl" style={{ aspectRatio: "9/16" }}>
        <video
          ref={videoRef}
          src="/Images/video.mp4"
          className="w-full h-full object-cover"
          playsInline
          loop
          onClick={handleTap}
          style={{ cursor: "pointer" }}
        />

        {/* Gradient overlay bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />

        {/* Label */}
        <div className="absolute top-4 left-4 z-20">
          <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 text-white text-xs font-semibold">
            🎬 Next Level Gafsa
          </span>
        </div>

        {/* Controls overlay */}
        <AnimatePresence>
          {(showControls || !playing) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 z-20 flex flex-col justify-between p-4 pointer-events-none"
            >
              {/* Center play/pause */}
              <div className="flex-1 flex items-center justify-center pointer-events-auto">
                <button
                  onClick={handleTap}
                  className="w-14 h-14 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-black/60 transition-colors"
                >
                  {playing
                    ? <Pause className="w-6 h-6 fill-white" />
                    : <Play className="w-6 h-6 fill-white ml-1" />
                  }
                </button>
              </div>

              {/* Bottom: mute button */}
              <div className="flex justify-end pointer-events-auto">
                <button
                  onClick={toggleMute}
                  className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-black/60 transition-colors"
                >
                  {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ─── Main Section ───────────────────────────────────────── */
export function VideoGallery() {
  const shouldReduceMotion = useReducedMotion()
  const [activeModal, setActiveModal] = useState<Highlight | null>(null)

  return (
    <>
      <section id="about" className="relative py-16 sm:py-24 lg:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section header */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-display mb-4">
              About <span className="text-gradient-lime">Next Level Gafsa</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
              A professional language training center dedicated to helping students in Gafsa reach their full potential.
            </p>
          </motion.div>

          {/* Video + Cards side by side */}
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14 mb-12 sm:mb-16">

            {/* TikTok video */}
            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex-shrink-0 flex justify-center w-full lg:w-auto"
            >
              <TikTokVideo />
            </motion.div>

            {/* Language cards stacked vertically on desktop right side */}
            <div className="flex-1 w-full grid grid-cols-1 gap-4">
              {highlights.map((item, index) => (
                <motion.button
                  key={item.title}
                  initial={shouldReduceMotion ? {} : { opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  onClick={() => setActiveModal(item)}
                  className="group relative rounded-xl overflow-hidden border border-border bg-card p-5 hover:border-primary/40 hover:shadow-[0_0_20px_-5px] hover:shadow-primary/20 transition-all duration-300 text-left w-full cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-3xl flex-shrink-0">{item.icon}</span>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                      <p className="text-xs text-primary mt-2 font-medium group-hover:underline">Learn more →</p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Info bar */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-2xl border border-border bg-card/50 p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-foreground mb-0.5 uppercase tracking-wider">Location</p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  4ème étage, IMM FABIO, en face lycée Houcine Bouzayen, Gafsa
                </p>
                <a
                  href="https://share.google/j5SuKufDsepK2YDuu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-primary hover:underline mt-1"
                >
                  Open in Maps <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-foreground mb-0.5 uppercase tracking-wider">Phone</p>
                <a href="tel:+21652281289" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                  52 281 289
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-foreground mb-0.5 uppercase tracking-wider">Hours</p>
                <p className="text-xs text-muted-foreground">Mon–Fri: 8AM – 8PM</p>
                <p className="text-xs text-muted-foreground">Saturday: 8AM – 12PM</p>
                <p className="text-xs text-muted-foreground/50">Sunday: Closed</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Facebook className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-foreground mb-0.5 uppercase tracking-wider">Follow Us</p>
                <a
                  href="https://www.facebook.com/p/Next-Level-Gafsa-61565472533746/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  Facebook <ExternalLink className="w-3 h-3" />
                </a>
                <br />
                <a
                  href="https://www.tiktok.com/@next.level.gafsa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  TikTok <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Language Modal */}
      {activeModal && <LanguageModal item={activeModal} onClose={() => setActiveModal(null)} />}
    </>
  )
}
