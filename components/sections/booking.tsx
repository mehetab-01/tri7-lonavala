"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Calendar } from "lucide-react"

const guestOptions = ["1", "2", "4", "6", "8", "10", "12", "15"]
const moodOptions = [
  "Chilling by the Pool",
  "A Rooftop Party",
  "Complete Disconnect",
  "A Birthday Weekend",
  "A Reunion of Friends",
]

export function Booking() {
  const [guests, setGuests] = useState("7")
  const [mood, setMood] = useState("Chilling by the Pool")
  const [date, setDate] = useState("")

  return (
    <section id="book" className="relative bg-forest text-ivory py-32 md:py-48 px-6 md:px-12 overflow-hidden">
      {/* Decorative dots */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
        <svg width="100%" height="100%">
          <pattern id="dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="currentColor" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="relative max-w-[1100px] mx-auto">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[10px] uppercase tracking-[0.4em] text-gold mb-8 inline-flex items-center gap-3"
        >
          <span className="h-px w-8 bg-gold" />
          Plan Your Escape
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.05] text-balance mb-16"
        >
          Tell us your <span className="italic text-gold-soft">perfect</span> weekend.
        </motion.h2>

        {/* Mad libs sentence */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-serif text-3xl md:text-5xl leading-[1.5] md:leading-[1.4] text-ivory/90 max-w-5xl"
        >
          I want to escape to{" "}
          <span className="italic text-gold">Tri7</span> with{" "}
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="ghost-input text-gold-soft font-serif text-3xl md:text-5xl bg-forest"
          >
            {guestOptions.map((g) => (
              <option key={g} value={g} className="text-foreground bg-ivory">
                {g}
              </option>
            ))}
          </select>{" "}
          {Number.parseInt(guests) === 1 ? "soul" : "souls"} on{" "}
          <span className="inline-flex items-center gap-2 align-baseline">
            <Calendar className="h-6 w-6 text-gold inline-block -mt-1" />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="ghost-input text-gold-soft font-serif text-2xl md:text-4xl bg-forest"
              style={{ colorScheme: "dark" }}
            />
          </span>
          . We&apos;re looking for{" "}
          <select
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            className="ghost-input text-gold-soft font-serif text-3xl md:text-5xl bg-forest max-w-full"
          >
            {moodOptions.map((m) => (
              <option key={m} value={m} className="text-foreground bg-ivory">
                {m}
              </option>
            ))}
          </select>
          .
        </motion.div>

        {/* Contact + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl"
        >
          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-[0.3em] text-ivory/60">Your Name</label>
            <input
              type="text"
              placeholder="Aarav Kapoor"
              className="bg-transparent border-b border-ivory/30 py-3 text-lg outline-none focus:border-gold transition-colors"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-[0.3em] text-ivory/60">WhatsApp</label>
            <input
              type="tel"
              placeholder="+91 98765 43210"
              className="bg-transparent border-b border-ivory/30 py-3 text-lg outline-none focus:border-gold transition-colors"
            />
          </div>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.7 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="gold-pulse mt-16 inline-flex items-center gap-3 rounded-full bg-gold text-foreground px-10 py-5 text-sm uppercase tracking-[0.3em] hover:bg-gold-soft transition-colors"
        >
          Send My Escape Plan
          <ArrowRight className="h-4 w-4" />
        </motion.button>

        <p className="mt-8 text-sm text-ivory/50 italic">
          We reply within 12 hours. Always personal. Never automated.
        </p>
      </div>
    </section>
  )
}
