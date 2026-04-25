"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

const items = [
  "Mountain Air",
  "Bonfire Nights",
  "Infinity Pool",
  "Zero Crowd",
  "Private BBQ",
  "Forest Lawn",
  "Misty Mornings",
  "Seven Souls",
]

export function MarqueeStrip() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const x = useTransform(scrollYProgress, [0, 1], ["10%", "-30%"])
  const xReverse = useTransform(scrollYProgress, [0, 1], ["-30%", "10%"])

  return (
    <section ref={ref} className="relative bg-background py-16 md:py-24 overflow-hidden border-y border-border/50">
      <motion.div style={{ x }} className="flex gap-8 whitespace-nowrap font-serif text-[8vw] md:text-[6vw] leading-none text-foreground">
        {[...items, ...items].map((item, i) => (
          <span key={`a-${i}`} className="inline-flex items-center gap-8">
            <span className={i % 2 === 0 ? "italic" : "text-gold"}>{item}</span>
            <span className="inline-block h-3 w-3 rounded-full bg-forest" />
          </span>
        ))}
      </motion.div>
      <motion.div style={{ x: xReverse }} className="flex gap-8 mt-4 whitespace-nowrap font-serif text-[8vw] md:text-[6vw] leading-none text-foreground/40">
        {[...items, ...items].map((item, i) => (
          <span key={`b-${i}`} className="inline-flex items-center gap-8">
            <span className="italic">{item}</span>
            <span className="inline-block h-3 w-3 rounded-full bg-gold" />
          </span>
        ))}
      </motion.div>
    </section>
  )
}
