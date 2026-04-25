"use client"

import { motion } from "framer-motion"
import { Waves, Flame, UtensilsCrossed, ConciergeBell, Mountain, ShieldCheck } from "lucide-react"
import type { LucideIcon } from "lucide-react"

type Card = {
  icon: LucideIcon
  title: string
  desc: string
  span?: string
  tone?: "ivory" | "forest" | "gold"
}

const cards: Card[] = [
  {
    icon: Waves,
    title: "Infinity Pool",
    desc: "An edge that dissolves into the valley. Sunrise dips, sunset cocktails, no time in between.",
    span: "md:col-span-2 md:row-span-2",
    tone: "forest",
  },
  {
    icon: Flame,
    title: "Private Bonfire",
    desc: "Hand-stacked firepit under a sky thick with stars. Bring stories. Leave heavier ones behind.",
  },
  {
    icon: UtensilsCrossed,
    title: "BBQ Nights",
    desc: "Open-flame terrace, marinated everything. Your only job is to show up hungry.",
    tone: "gold",
  },
  {
    icon: ConciergeBell,
    title: "In-Villa Caretaker",
    desc: "Quiet, attentive, anticipatory. The kind of hospitality you forget to notice.",
  },
  {
    icon: Mountain,
    title: "Mountain Views",
    desc: "Sahyadri ranges in every window. Mist in the morning, gold at dusk.",
    span: "md:col-span-2",
  },
  {
    icon: ShieldCheck,
    title: "Zero-Crowd Policy",
    desc: "One booking. One group. Seven keys. No surprises, no shared corridors.",
  },
]

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 60, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

function ToneClasses(tone?: Card["tone"]) {
  switch (tone) {
    case "forest":
      return {
        bg: "bg-forest text-ivory",
        sub: "text-ivory/70",
        icon: "text-gold",
        border: "border-forest",
      }
    case "gold":
      return {
        bg: "bg-gold text-forest",
        sub: "text-forest/70",
        icon: "text-forest",
        border: "border-gold",
      }
    default:
      return {
        bg: "bg-card text-forest",
        sub: "text-muted-foreground",
        icon: "text-gold",
        border: "border-border",
      }
  }
}

export function VibeSection() {
  return (
    <section id="vibe" className="relative py-28 md:py-40 px-6 md:px-10 bg-ivory">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16 md:mb-24">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="text-xs tracking-[0.4em] uppercase text-gold mb-4"
            >
              02 — The Experience
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-5xl md:text-7xl text-forest leading-[0.95] tracking-tight"
            >
              The Tri7 <span className="italic text-gold">Experience</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-md text-foreground/70 leading-relaxed"
          >
            Six small luxuries that, together, rearrange your week. Designed for stillness, built for celebration.
          </motion.p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 md:auto-rows-[220px] gap-5"
        >
          {cards.map((c) => {
            const Icon = c.icon
            const t = ToneClasses(c.tone)
            return (
              <motion.div
                key={c.title}
                variants={item}
                whileHover={{
                  y: -8,
                  boxShadow: "0 20px 60px -20px rgba(201,168,76,0.45)",
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className={`group relative rounded-2xl border ${t.border} ${t.bg} p-7 md:p-8 flex flex-col justify-between overflow-hidden ${c.span ?? ""}`}
              >
                <div className="flex items-center justify-between">
                  <Icon className={`${t.icon} transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`} size={28} />
                  <span className="text-[10px] tracking-[0.3em] uppercase opacity-50">Tri7</span>
                </div>
                <div className="mt-12">
                  <h3 className="font-serif text-2xl md:text-3xl leading-tight">
                    {c.title}
                  </h3>
                  <p className={`mt-3 text-sm md:text-base leading-relaxed ${t.sub}`}>
                    {c.desc}
                  </p>
                </div>
                {/* Glow */}
                <div className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 [background:radial-gradient(400px_circle_at_var(--x,50%)_var(--y,50%),rgba(201,168,76,0.12),transparent_50%)]" />
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
