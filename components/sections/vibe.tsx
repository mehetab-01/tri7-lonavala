"use client"

import { motion } from "framer-motion"
import { Waves, Flame, ChefHat, Users, Mountain, Lock } from "lucide-react"

const cards = [
  {
    icon: Waves,
    title: "Infinity Pool",
    desc: "A heated edge-less pool spilling into the valley. Sunrise dips, sunset cocktails.",
    span: "md:col-span-2",
  },
  {
    icon: Flame,
    title: "Private Bonfire",
    desc: "A stone-rimmed fire pit. Stories that linger past midnight.",
    span: "",
  },
  {
    icon: ChefHat,
    title: "BBQ Nights",
    desc: "Grills, marinades, and the kind of dinner you talk about for years.",
    span: "",
  },
  {
    icon: Users,
    title: "In-Villa Caretaker",
    desc: "A discreet team. Your every want anticipated before you ask.",
    span: "md:col-span-2",
  },
  {
    icon: Mountain,
    title: "Mountain Views",
    desc: "Three sides of glass. The Sahyadris, all yours.",
    span: "md:col-span-2",
  },
  {
    icon: Lock,
    title: "Zero-Crowd Policy",
    desc: "Just your seven. Never anyone else.",
    span: "",
  },
]

export function Vibe() {
  return (
    <section id="vibe" className="relative bg-background py-32 md:py-48 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-20 md:mb-28 max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-[10px] uppercase tracking-[0.4em] text-gold mb-6 inline-flex items-center gap-3"
          >
            <span className="h-px w-8 bg-gold" />
            The Vibe
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[12vw] md:text-7xl lg:text-8xl leading-[0.95] text-balance"
          >
            The <span className="italic text-forest">Tri7</span> Experience
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-8 text-lg md:text-xl text-muted-foreground max-w-xl text-pretty leading-relaxed"
          >
            Six rituals. One unforgettable weekend. Each thoughtfully crafted, never compromised.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {cards.map((card, i) => {
            const Icon = card.icon
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -8 }}
                className={`group relative rounded-2xl border border-border bg-card p-8 md:p-10 overflow-hidden transition-shadow duration-500 hover:shadow-[0_30px_80px_-30px_rgba(26,46,26,0.25)] ${card.span}`}
              >
                {/* Hover gold glow */}
                <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-gold/0 via-gold/0 to-gold/0 group-hover:from-gold/15 group-hover:to-forest/10 transition-all duration-500" />

                <div className="relative flex flex-col h-full justify-between gap-12 min-h-[240px]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sand text-forest group-hover:bg-forest group-hover:text-ivory transition-all duration-500">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-3xl md:text-4xl mb-3 leading-tight">{card.title}</h3>
                    <p className="text-muted-foreground text-pretty leading-relaxed">{card.desc}</p>
                  </div>
                </div>

                {/* Index */}
                <span className="absolute top-6 right-6 text-xs tracking-widest text-foreground/30 font-mono">
                  0{i + 1}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
