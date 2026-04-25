"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useEffect } from "react"
import { gsap } from "gsap"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const headingRef = useRef<HTMLHeadingElement>(null)

  // Split-text reveal with GSAP
  useEffect(() => {
    if (!headingRef.current) return
    const words = headingRef.current.querySelectorAll(".word")
    gsap.fromTo(
      words,
      { y: 120, rotateX: -80, opacity: 0 },
      {
        y: 0,
        rotateX: 0,
        opacity: 1,
        duration: 1.4,
        stagger: 0.08,
        ease: "expo.out",
        delay: 0.3,
      },
    )
  }, [])

  const headingText = "Your Private Mountain Escape".split(" ")

  return (
    <section
      ref={ref}
      id="top"
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center"
    >
      {/* Parallax background image */}
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-10">
        <img
          src="/images/villa-hero.jpg"
          alt="Tri7 villa nestled in the Lonavala mountains"
          className="h-full w-full object-cover"
        />
        {/* Light cinematic wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-ivory/30 via-ivory/10 to-ivory/80" />
        <div className="absolute inset-0 bg-gradient-to-tr from-forest/10 via-transparent to-gold/10 mix-blend-multiply" />
      </motion.div>

      {/* Floating decorative ornaments */}
      <motion.div
        aria-hidden
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute top-[18%] left-[8%] hidden md:block w-40 h-40 rounded-full border border-gold/40"
      />
      <motion.div
        aria-hidden
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[20%] right-[10%] hidden md:block w-24 h-24 rounded-full bg-gold/20 blur-xl"
      />

      <motion.div style={{ opacity: fade }} className="relative z-10 px-6 text-center max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="text-xs md:text-sm tracking-[0.5em] uppercase text-gold mb-8"
        >
          Lonavala · Maharashtra
        </motion.p>

        <h1
          ref={headingRef}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[8.5rem] leading-[0.95] text-forest tracking-tight"
          style={{ perspective: 1000 }}
        >
          {headingText.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden align-baseline pr-3">
              <motion.span
                animate={i === 2 ? { y: [0, -12, 0] } : undefined}
                transition={i === 2 ? { duration: 4, repeat: Infinity, ease: "easeInOut" } : undefined}
                className={`word inline-block ${i === 2 ? "italic text-gold" : ""}`}
                style={{ transformOrigin: "0% 100%" }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="mt-10 font-sans text-base md:text-lg text-foreground/70 tracking-wide"
        >
          Seven souls. One villa. No rules.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-12 flex items-center justify-center gap-6 flex-wrap"
        >
          <motion.a
            href="#vibe"
            whileHover={{
              boxShadow: "0 0 0 4px rgba(201,168,76,0.15), 0 12px 40px rgba(201,168,76,0.35)",
              y: -2,
            }}
            transition={{ duration: 0.3 }}
            className="group inline-flex items-center gap-3 rounded-full border border-gold/70 bg-ivory/60 backdrop-blur px-8 py-4 text-sm uppercase tracking-[0.3em] text-forest"
          >
            Explore
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </motion.a>

          <a
            href="#plan"
            className="text-sm uppercase tracking-[0.3em] text-foreground/60 hover:text-gold transition-colors underline-offset-8 hover:underline"
          >
            Plan Your Stay
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-foreground/50">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-gold to-transparent" />
      </motion.div>
    </section>
  )
}
