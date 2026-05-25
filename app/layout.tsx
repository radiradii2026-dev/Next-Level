import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono, PT_Mono } from "next/font/google"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
const _ptMono = PT_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pt-mono",
})

export const metadata: Metadata = {
  title: "Next Level Gafsa — Language Center",
  description:
    "Learn German, French, and English at Next Level Gafsa. Professional language training in Gafsa, Tunisia — all levels from A1 to B2.",
  icons: {
    icon: "/Images/logo.png",
    apple: "/Images/logo.png",
  },
}

export const viewport: Viewport = {
  colorScheme: "dark light",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark ${_ptMono.variable}`}>
      <body className="font-sans antialiased min-h-screen">
        {children}
      </body>
    </html>
  )
}
