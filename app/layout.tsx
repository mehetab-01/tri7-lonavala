import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Tri7 — Your Private Mountain Escape · Lonavala",
  description:
    "Tri7 is a private luxury villa nestled in the Lonavala hills. Seven souls. One villa. No rules. Infinity pool, bonfire nights, panoramic mountain views.",
  generator: "v0.app",
  openGraph: {
    title: "Tri7 — Your Private Mountain Escape",
    description: "Seven souls. One villa. No rules.",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#faf7f2",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased grain">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
