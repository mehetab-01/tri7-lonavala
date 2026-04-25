"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useState } from "react"
import { Menu, X } from "lucide-react"

const links = [
  { label: "Vibe", href: "#vibe" },
  { label: "Gallery", href: "#gallery" },
  { label: "Plan", href: "#plan" },
  { label: "Contact", href: "#contact" },
]

export function SiteNav() {
  const { scrollY } = useScroll()
  const bgOpacity = useTransform(scrollY, [0, 120], [0, 0.85])
  const blur = useTransform(scrollY, [0, 120], [0, 12])
  const [open, setOpen] = useState(false)

  return (
    <>
      <motion.header
        style={{
          backgroundColor: useTransform(bgOpacity, (v) => `rgba(250, 247, 242, ${v})`),
          backdropFilter: useTransform(blur, (v) => `blur(${v}px)`),
        }}
        className="fixed top-0 inset-x-0 z-40 border-b border-transparent"
      >
        <nav className="mx-auto max-w-7xl flex items-center justify-between px-6 md:px-10 h-16 md:h-20">
          <a href="#top" className="font-serif text-2xl tracking-[0.3em] text-forest">
            TRI<span className="text-gold">7</span>
          </a>
          <div className="hidden md:flex items-center gap-10">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm uppercase tracking-[0.25em] text-foreground/70 hover:text-gold transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
          <a
            href="#plan"
            className="hidden md:inline-flex h-10 items-center rounded-full border border-gold px-5 text-xs uppercase tracking-[0.25em] text-forest hover:bg-gold/10 transition-colors"
          >
            Book
          </a>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden text-forest"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <motion.div
        initial={false}
        animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: -20, transitionEnd: { display: "none" } }}
        onAnimationStart={() => open && (document.body.style.overflow = "hidden")}
        onAnimationComplete={() => !open && (document.body.style.overflow = "")}
        style={{ display: open ? "flex" : undefined }}
        className="fixed inset-0 z-30 bg-ivory/95 backdrop-blur-md flex-col items-center justify-center gap-8 md:hidden"
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="font-serif text-4xl text-forest hover:text-gold transition-colors"
          >
            {l.label}
          </a>
        ))}
        <a
          href="#plan"
          onClick={() => setOpen(false)}
          className="mt-4 inline-flex h-12 items-center rounded-full border border-gold px-8 text-xs uppercase tracking-[0.25em] text-forest"
        >
          Book Your Escape
        </a>
      </motion.div>
    </>
  )
}
