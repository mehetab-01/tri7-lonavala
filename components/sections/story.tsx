"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Image from "next/image"

const text =
  "There is a place in the Sahyadris where the road ends and the silence begins. Where the mist holds onto the verandah until noon, and the only schedule is sunrise, sundown, and the next bottle of wine. We built Tri7 for the ones who arrive a little tired and leave a little new."

export function Story() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const imgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"])
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1, 1.05])
  const stickerRotate = useTransform(scrollYProgress, [0, 1], [-180, 180])

  const words = text.split(" ")

  return (
    <section id="story" ref={ref} className="relative bg-sand py-32 md:py-48 px-6 md:px-12 overflow-hidden">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        {/* Image */}
        <div className="lg:col-span-5 relative aspect-[3/4] rounded-2xl overflow-hidden order-2 lg:order-1">
          <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0 -top-[10%] h-[120%]">
            <Image src="/villa-bonfire.jpg" alt="Bonfire at dusk" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
          </motion.div>

          {/* Rotating sticker */}
          <motion.div
            style={{ rotate: stickerRotate }}
            className="absolute -top-8 -right-8 md:top-8 md:right-8 z-10 h-32 w-32 rounded-full bg-gold flex items-center justify-center text-foreground"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
              <defs>
                <path id="circle" d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
              </defs>
              <text className="text-[10px] uppercase tracking-[0.2em] fill-current font-mono">
                <textPath xlinkHref="#circle" startOffset="0">
                  Est · 2024 · Lonavala · Maharashtra · Tri7 ·
                </textPath>
              </text>
            </svg>
            <span className="font-serif text-2xl italic">7</span>
          </motion.div>
        </div>

        {/* Text reveal */}
        <div className="lg:col-span-7 order-1 lg:order-2">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[10px] uppercase tracking-[0.4em] text-gold mb-8 inline-flex items-center gap-3"
          >
            <span className="h-px w-8 bg-gold" />
            Our Story
          </motion.span>

          <p className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.15] text-balance">
            {words.map((word, i) => {
              const start = i / words.length
              const end = start + 1.5 / words.length
              return <Word key={i} progress={scrollYProgress} range={[start, end]} word={word} />
            })}
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 flex items-center gap-6"
          >
            <div className="h-px flex-1 bg-foreground/20" />
            <span className="font-serif italic text-foreground/70">— The Tri7 Family</span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Word({
  progress,
  range,
  word,
}: {
  progress: ReturnType<typeof useScroll>["scrollYProgress"]
  range: [number, number]
  word: string
}) {
  const opacity = useTransform(progress, range, [0.18, 1])
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.25em]">
      {word}
    </motion.span>
  )
}
