"use client"

import { useEffect, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const imgRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"])
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  useEffect(() => {
    if (!titleRef.current) return
    const ctx = gsap.context(() => {
      // Split title into characters for stagger reveal
      const chars = titleRef.current!.querySelectorAll(".char")
      gsap.from(chars, {
        yPercent: 120,
        rotate: 8,
        opacity: 0,
        stagger: 0.025,
        duration: 1.1,
        ease: "expo.out",
        delay: 0.3,
      })

      // Subtle continuous floating on the image
      gsap.to(imgRef.current, {
        yPercent: 2,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const headingLine1 = "Your Private"
  const headingLine2 = "Mountain Escape"

  const splitChars = (text: string) =>
    text.split("").map((c, i) => (
      <span key={i} className="char inline-block" style={{ overflow: "hidden" }}>
        <span className="inline-block">{c === " " ? "\u00A0" : c}</span>
      </span>
    ))

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative h-[110vh] w-full overflow-hidden bg-background"
    >
      {/* Background image with parallax */}
      <motion.div
        ref={imgRef}
        style={{ y: imgY }}
        className="absolute inset-0 -top-[10vh] h-[130vh] w-full"
      >
        <Image
          src="/villa-hero.jpg"
          alt="Tri7 villa nestled in the Lonavala hills"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ivory/30 via-ivory/10 to-ivory/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-ivory via-transparent to-transparent" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: titleY, opacity: textOpacity }}
        className="relative z-10 flex h-screen flex-col items-center justify-center px-6 text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="mb-6 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-foreground/70"
        >
          <span className="h-px w-8 bg-foreground/40" />
          Lonavala · Maharashtra
          <span className="h-px w-8 bg-foreground/40" />
        </motion.span>

        <h1
          ref={titleRef}
          className="font-serif text-[12vw] md:text-[8.5vw] leading-[0.95] tracking-tight text-foreground max-w-[14ch]"
        >
          <span className="block italic">{splitChars(headingLine1)}</span>
          <span className="block">{splitChars(headingLine2)}</span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="mt-8 max-w-md text-lg md:text-xl text-muted-foreground italic font-serif"
        >
          Seven souls. One villa. No rules.
        </motion.p>

        <motion.a
          href="#vibe"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="group mt-12 inline-flex items-center gap-3 rounded-full border-2 border-gold bg-ivory/40 backdrop-blur-sm px-8 py-4 text-sm uppercase tracking-[0.3em] text-foreground hover:bg-gold transition-all duration-500"
          style={{ boxShadow: "0 10px 40px -10px rgba(201,168,76,0.4)" }}
        >
          Explore the Villa
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </motion.a>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-foreground/60">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="h-10 w-px bg-foreground/40"
        />
      </motion.div>
    </section>
  )
}
