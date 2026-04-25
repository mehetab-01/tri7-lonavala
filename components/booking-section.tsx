"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { ArrowRight, Calendar as CalendarIcon } from "lucide-react"

const guestOptions = Array.from({ length: 15 }, (_, i) => i + 1)
const vibeOptions = ["Chilling by the Pool", "A Rooftop Party", "Complete Disconnect"]

export function BookingSection() {
  const [guests, setGuests] = useState<number>(7)
  const [date, setDate] = useState<string>("")
  const [vibe, setVibe] = useState<string>(vibeOptions[0])

  return (
    <section id="plan" className="relative bg-ivory py-28 md:py-40 px-6 md:px-10 overflow-hidden">
      {/* Decorative orbs */}
      <motion.div
        aria-hidden
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 -left-20 w-64 h-64 rounded-full bg-gold/10 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 -right-10 w-72 h-72 rounded-full bg-forest/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-gold mb-4">04 — Reserve</p>
          <h2 className="font-serif text-5xl md:text-7xl text-forest leading-[0.95]">
            Plan Your <span className="italic text-gold">Escape</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 md:mt-24 rounded-3xl border border-border bg-card/80 backdrop-blur p-8 md:p-16 shadow-[0_30px_80px_-30px_rgba(26,46,26,0.18)]"
        >
          <p className="font-serif text-2xl md:text-4xl lg:text-5xl leading-[1.45] md:leading-[1.5] text-forest text-balance">
            I want to escape to{" "}
            <span className="text-gold italic">Tri7</span> with{" "}
            <span className="relative inline-block">
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="ghost-input appearance-none pr-6"
              >
                {guestOptions.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-gold text-sm">▾</span>
            </span>{" "}
            {guests === 1 ? "guest" : "guests"} on{" "}
            <span className="relative inline-block">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="ghost-input pr-7"
                placeholder="a date"
              />
              <CalendarIcon
                size={16}
                className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-gold"
              />
            </span>
            . We&apos;re looking forward to{" "}
            <span className="relative inline-block">
              <select
                value={vibe}
                onChange={(e) => setVibe(e.target.value)}
                className="ghost-input appearance-none pr-6"
              >
                {vibeOptions.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-gold text-sm">▾</span>
            </span>
            .
          </p>

          <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="text-sm text-foreground/60">
              <p>
                <span className="text-gold">✦</span> Average response under 30 minutes
              </p>
              <p className="mt-1">
                <span className="text-gold">✦</span> Two-night minimum on weekends
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={(e) => {
                e.preventDefault()
                const summary = `Hi Tri7! I'd like to book for ${guests} ${guests === 1 ? "guest" : "guests"}${date ? ` on ${date}` : ""} — vibe: ${vibe}.`
                if (typeof window !== "undefined") {
                  window.open(`https://wa.me/919999999999?text=${encodeURIComponent(summary)}`, "_blank")
                }
              }}
              className="gold-pulse inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-sm uppercase tracking-[0.25em] text-forest font-medium hover:bg-gold-soft transition-colors"
            >
              Send My Escape Plan
              <ArrowRight size={16} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
