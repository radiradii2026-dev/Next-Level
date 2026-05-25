import Link from "next/link"
import Image from "next/image"
import { MapPin, Phone, Clock } from "lucide-react"

const footerLinks = {
  Courses: [
    { label: "German A1–B2", href: "#courses" },
    { label: "French", href: "#courses" },
    { label: "English", href: "#courses" },
    { label: "BAC Prep", href: "#courses" },
  ],
  Center: [
    { label: "About", href: "#about" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "FAQ", href: "#faq" },
  ],
  Enroll: [
    { label: "Registration Form", href: "https://docs.google.com/forms/d/e/1FAIpQLScOMFJCR1oshu6mYc5TO3jhLfbHzo6RRUN5awLTmhAwKfyVng/viewform" },
    { label: "Google Maps", href: "https://share.google/j5SuKufDsepK2YDuu" },
    { label: "Facebook", href: "https://www.facebook.com/p/Next-Level-Gafsa-61565472533746/" },
    { label: "TikTok", href: "https://www.tiktok.com/@next.level.gafsa" },
  ],
}

export function Footer() {
  return (
    <footer className="relative border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <Image
                src="/Images/logo.png"
                alt="Next Level Gafsa"
                width={32}
                height={32}
                className="object-contain"
              />
              <span
                className="font-[family-name:var(--font-pt-mono)] font-bold text-base text-foreground"
                style={{ letterSpacing: "-0.05em" }}
              >
                Next Level
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-muted-foreground mb-4">
              Professional language training in Gafsa, Tunisia.
            </p>
            <div className="space-y-2 text-xs text-muted-foreground">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
                <span>4ème étage, IMM FABIO, en face lycée Houcine Bouzayen, Gafsa</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                <a href="tel:+21652281289" className="hover:text-foreground transition-colors">52 281 289</a>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
                <span>Mon–Fri: 8AM–8PM · Sat: 8AM–12PM</span>
              </div>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-medium tracking-wider uppercase text-muted-foreground mb-3 sm:mb-4">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-12 pt-4 sm:pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] sm:text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Next Level Gafsa. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="https://www.facebook.com/p/Next-Level-Gafsa-61565472533746/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <span className="sr-only">Facebook</span>
              <svg className="w-4 sm:w-5 h-4 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </Link>
            <Link
              href="https://www.tiktok.com/@next.level.gafsa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <span className="sr-only">TikTok</span>
              <svg className="w-4 sm:w-5 h-4 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
