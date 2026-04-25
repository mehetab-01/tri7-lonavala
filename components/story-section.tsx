"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

const lines = [
  "Wake up to mist curling over the Sahyadris.",
  "Float in a pool that ends at the horizon.",
  "Feast under the open sky.",
  "Sleep where the stars feel closer.",
]

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const numberRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      const lineEls = gsap.utils.toArray<HTMLElement>(".story-line")

      // Set initial state
      gsap.set(lineEls, { opacity: 0.08, filter: "blur(2px)" })

      lineEls.forEach((el, i) => {
        gsap.to(el, {
          opacity: 1,
          filter: "blur(0px)",
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            end: "top 35%",
            scrub: true,
            onEnter: () => {
              if (numberRef.current) {
                numberRef.current.textContent = `0${i + 1}`
              }
            },
            onEnterBack: () => {
              if (numberRef.current) {
                numberRef.current.textContent = `0${i + 1}`
              }
            },
          },
        })

        gsap.to(el, {
          opacity: 0.2,
          filter: "blur(2px)",
          ease: "power2.in",
          scrollTrigger: {
            trigger: el,
            start: "top 25%",
            end: "top -20%",
            scrub: true,
          },
        })
      })

      // Background image parallax
      const img = sectionRef.current?.querySelector(".story-bg") as HTMLElement
      if (img) {
        gsap.to(img, {
          yPercent: 20,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative bg-sand py-32 md:py-48 overflow-hidden"
    >
      {/* Soft parallax background */}
      <div className="absolute inset-0 -z-0 opacity-30">
        <img
          src="/images/forest-lawn.jpg"
          alt=""
          className="story-bg h-[120%] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-sand via-sand/70 to-sand" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex items-baseline gap-6 mb-16 md:mb-24">
          <span ref={numberRef} className="font-mono text-sm text-gold tracking-[0.3em]">
            01
          </span>
          <p className="text-xs tracking-[0.4em] uppercase text-foreground/50">A Day at Tri7</p>
        </div>

        <div className="space-y-16 md:space-y-32">
          {lines.map((line, i) => (
            <p
              key={i}
              className="story-line font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-forest text-balance max-w-5xl"
            >
              {i === 1 || i === 3 ? (
                <span className="italic text-gold">{line}</span>
              ) : (
                line
              )}
            </p>
          ))}
        </div>

        <div className="mt-32 flex justify-end">
          <p className="font-serif italic text-2xl text-forest/70 max-w-sm text-right">
            &mdash; built for the kind of stillness you can&apos;t schedule.
          </p>
        </div>
      </div>
    </section>
  )
}
