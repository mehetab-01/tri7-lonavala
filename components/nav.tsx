"use client"

import { motion } from "framer-motion"

export function Nav() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 mix-blend-multiply"
    >
      <div className="max-w-[1600px] mx-auto flex items-center justify-between">
        <a href="#top" className="font-serif text-2xl md:text-3xl tracking-tight text-foreground">
          Tri<span className="text-primary">7</span>
          <span className="text-accent">.</span>
        </a>
        <nav className="hidden md:flex items-center gap-10 text-xs uppercase tracking-[0.2em] text-foreground/70">
          <a href="#vibe" className="hover:text-primary transition-colors">
            Vibe
          </a>
          <a href="#gallery" className="hover:text-primary transition-colors">
            Gallery
          </a>
          <a href="#story" className="hover:text-primary transition-colors">
            Story
          </a>
          <a href="#book" className="hover:text-primary transition-colors">
            Book
          </a>
        </nav>
        <a
          href="#book"
          className="text-xs uppercase tracking-[0.2em] border border-foreground/30 rounded-full px-4 py-2 hover:bg-foreground hover:text-background transition-colors"
        >
          Reserve
        </a>
      </div>
    </motion.header>
  )
}
