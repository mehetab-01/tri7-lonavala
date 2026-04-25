"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

const tiles = [
  { label: "The Master Suite", img: "/images/master-suite.jpg", num: "01" },
  { label: "The Pool Deck", img: "/images/pool-deck.jpg", num: "02" },
  { label: "The Forest Lawn", img: "/images/forest-lawn.jpg", num: "03" },
  { label: "The BBQ Terrace", img: "/images/bbq-terrace.jpg", num: "04" },
  { label: "The Bonfire Pit", img: "/images/bonfire-pit.jpg", num: "05" },
  { label: "The Open Lounge", img: "/images/open-lounge.jpg", num: "06" },
]

export function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      const section = sectionRef.current
      const track = trackRef.current
      if (!section || !track) return

      const isDesktop = window.matchMedia("(min-width: 768px)").matches
      if (!isDesktop) return

      const distance = () => track.scrollWidth - window.innerWidth + 80

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })

      // Parallax inner images
      gsap.utils.toArray<HTMLElement>(".gallery-img").forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.2, x: -40 },
          {
            scale: 1,
            x: 40,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        )
      })

      // Heading scrub
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { letterSpacing: "0em" },
          {
            letterSpacing: "0.15em",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "top top",
              scrub: true,
            },
          },
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative bg-forest text-ivory py-24 md:py-0 md:h-screen overflow-hidden"
    >
      <div className="md:absolute md:inset-0 md:flex md:items-center">
        <div className="px-6 md:pl-16 mb-12 md:mb-0 md:absolute md:top-1/2 md:-translate-y-1/2 md:left-16 md:z-10 md:max-w-sm md:pointer-events-none">
          <p className="text-xs tracking-[0.4em] uppercase text-gold mb-4">03 — Gallery</p>
          <h2
            ref={headingRef}
            className="font-serif text-5xl md:text-7xl leading-[0.95]"
          >
            Spaces that <br />
            <span className="italic text-gold">slow you</span> down.
          </h2>
          <p className="mt-6 text-ivory/60 hidden md:block">Scroll →</p>
        </div>

        <div
          ref={trackRef}
          className="flex gap-5 md:gap-8 px-6 md:pl-[28rem] md:pr-24 will-change-transform"
        >
          {tiles.map((t) => (
            <div
              key={t.label}
              className="group relative shrink-0 w-[78vw] sm:w-[55vw] md:w-[42vw] lg:w-[34vw] aspect-[3/4] overflow-hidden rounded-xl bg-forest-soft"
            >
              <img
                src={t.img || "/placeholder.svg"}
                alt={t.label}
                className="gallery-img absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/20 to-transparent" />
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
                <span className="font-mono text-xs tracking-[0.3em] text-gold">{t.num}</span>
                <div>
                  <h3 className="font-serif text-2xl md:text-4xl text-ivory">{t.label}</h3>
                  <div className="mt-3 h-px w-12 bg-gold transition-all duration-500 group-hover:w-24" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
