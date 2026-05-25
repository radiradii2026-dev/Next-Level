"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Menu, X, ArrowRight, ChevronDown, Sun, Moon } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const ENROLL_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScOMFJCR1oshu6mYc5TO3jhLfbHzo6RRUN5awLTmhAwKfyVng/viewform"

const coursesMenu = [
  { href: "#courses", label: "🇩🇪 German (A1–B2)" },
  { href: "#courses", label: "🇫🇷 French" },
  { href: "#courses", label: "🇬🇧 English" },
  { href: "#courses", label: "🎓 BAC Prep" },
]

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#courses", label: "Courses" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
]

function scrollTo(id: string) {
  const el = document.querySelector(id)
  if (el) el.scrollIntoView({ behavior: "smooth" })
}

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isDark, setIsDark] = useState(true)

  // Sync with html class on mount
  useEffect(() => {
    const isLight = document.documentElement.classList.contains("light")
    setIsDark(!isLight)
  }, [])

  const toggleTheme = () => {
    const html = document.documentElement
    if (isDark) {
      html.classList.remove("dark")
      html.classList.add("light")
      setIsDark(false)
    } else {
      html.classList.remove("light")
      html.classList.add("dark")
      setIsDark(true)
    }
  }

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [mobileMenuOpen])

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="mx-auto max-w-6xl px-2 sm:px-4 lg:px-8 py-4" aria-label="Main navigation">
        <div className="flex h-14 items-center justify-between bg-background/60 backdrop-blur-xl border border-border/50 rounded-full px-4 sm:px-6">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5" aria-label="Next Level Gafsa home">
            <Image
              src="/Images/logo.png"
              alt="Next Level Gafsa"
              width={36}
              height={36}
              className="object-contain"
            />
            <span
              className="font-[family-name:var(--font-pt-mono)] font-bold text-base sm:text-lg text-foreground hidden sm:block"
              style={{ letterSpacing: "-0.05em" }}
            >
              Next Level
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-6">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors outline-none">
                Courses <ChevronDown className="w-3.5 h-3.5" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-52 bg-card/95 backdrop-blur-xl border-border">
                {coursesMenu.map((item) => (
                  <DropdownMenuItem
                    key={item.label}
                    className="cursor-pointer"
                    onClick={() => scrollTo(item.href)}
                  >
                    {item.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {navLinks.filter(l => l.href !== "#courses").map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Desktop right buttons */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-foreground/10 transition-colors"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <Button
              size="sm"
              rounded="full"
              className="gap-1.5"
              onClick={() => window.open(ENROLL_URL, "_blank")}
            >
              Enroll Now
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>

          {/* Mobile right */}
          <div className="flex lg:hidden items-center gap-1">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-full text-muted-foreground hover:text-foreground transition-colors"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              className="p-2 text-muted-foreground hover:text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden fixed inset-0 top-0 left-0 w-dvw h-dvh bg-background z-40 flex flex-col"
              role="dialog"
              aria-modal="true"
            >
              {/* Mobile header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-border/50">
                <Link href="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                  <Image src="/Images/logo.png" alt="Next Level Gafsa" width={32} height={32} className="object-contain" />
                  <span className="font-[family-name:var(--font-pt-mono)] font-bold text-base text-foreground" style={{ letterSpacing: "-0.05em" }}>
                    Next Level
                  </span>
                </Link>
                <button type="button" className="p-2 text-foreground" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 pt-4 pb-4">
                <div className="px-4 py-2 text-xs font-medium text-primary uppercase tracking-wider">Courses</div>
                {coursesMenu.map((item) => (
                  <button
                    key={item.label}
                    className="w-full text-left flex items-center gap-2 px-4 py-3 text-base text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-foreground/10"
                    onClick={() => { scrollTo(item.href); setMobileMenuOpen(false) }}
                  >
                    {item.label}
                  </button>
                ))}
                <div className="border-t border-border/50 my-3" />
                {navLinks.filter(l => l.href !== "#courses").map((link) => (
                  <button
                    key={link.href}
                    className="w-full text-left block px-4 py-3 text-base text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-foreground/10"
                    onClick={() => { scrollTo(link.href); setMobileMenuOpen(false) }}
                  >
                    {link.label}
                  </button>
                ))}
              </div>

              <div className="px-6 py-4 border-t border-border/50 flex flex-col gap-3">
                <Button
                  rounded="full"
                  className="py-6 text-base w-full gap-2"
                  onClick={() => { window.open(ENROLL_URL, "_blank"); setMobileMenuOpen(false) }}
                >
                  Enroll Now
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
