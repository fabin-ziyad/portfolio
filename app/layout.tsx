import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { MouseSpotlight } from "@/components/mouse-spotlight"
import "./globals.css"

export const metadata: Metadata = {
  title: "Software Engineer Portfolio | AI & Cybersecurity Expert",
  description: "Modern portfolio showcasing expertise in software development, AI, automation, and cybersecurity",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <MouseSpotlight />
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
