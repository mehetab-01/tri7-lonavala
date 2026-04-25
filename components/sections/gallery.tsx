"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

const images = [
  { src: "/villa-bedroom.jpg", title: "The Master Suite", caption: "01 / Sleep" },
  { src: "/villa-pool.jpg", title: "The Pool Deck", caption: "02 / Float" },
  { src: "/villa-lawn.jpg", title: "The Forest Lawn", caption: "03 / Wander" },
  { src: "/villa-bbq.jpg", title: "The BBQ Terrace", caption: "04 / Feast" },
  { src: "/villa-bonfire.jpg", title: "The Bonfire Pit", caption: "05 / Gather" },
  { src: "/villa-lounge.jpg", title: "The Open Lounge", caption: "06 / Linger" },
]

export function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return

    const ctx = gsap.context(() => {
      const track = trackRef.current!
      const totalScroll = track.scrollWidth - window.innerWidth

      const tween = gsap.to(track, {
        x: -totalScroll,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${totalScroll}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })

      // Parallax for inner images
      track.querySelectorAll(".gallery-img").forEach((img) => {
        gsap.to(img, {
          xPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: img.parentElement,
            containerAnimation: tween,
            start: "left right",
            end: "right left",
            scrub: true,
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="gallery" ref={sectionRef} className="relative h-screen overflow-hidden bg-background">
      {/* Section title overlay */}
      <div className="absolute top-0 left-0 right-0 z-20 pointer-events-none px-6 md:px-12 pt-12 md:pt-16">
        <div className="flex items-center justify-between max-w-[1600px] mx-auto">
          <span className="text-[10px] uppercase tracking-[0.4em] text-gold inline-flex items-center gap-3">
            <span className="h-px w-8 bg-gold" />
            Gallery
          </span>
          <span className="text-[10px] uppercase tracking-[0.4em] text-foreground/50 hidden md:inline">
            Drag · Scroll · Linger
          </span>
        </div>
      </div>

      <div ref={trackRef} className="flex h-full items-center gap-6 md:gap-10 pl-[10vw] pr-[10vw] will-change-transform">
        {images.map((img, i) => (
          <figure
            key={img.src}
            className={`relative shrink-0 overflow-hidden rounded-2xl ${
              i % 3 === 0 ? "h-[70vh] w-[60vw] md:w-[40vw]" : i % 3 === 1 ? "h-[55vh] w-[55vw] md:w-[35vw]" : "h-[78vh] w-[70vw] md:w-[45vw]"
            }`}
          >
            <div className="gallery-img absolute inset-0 -left-[10%] w-[120%] h-full">
              <Image src={img.src} alt={img.title} fill sizes="60vw" className="object-cover" />
            </div>
            <figcaption className="absolute bottom-0 left-0 right-0 p-6 md:p-8 bg-gradient-to-t from-black/60 to-transparent text-ivory">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold-soft mb-2">{img.caption}</p>
              <h3 className="font-serif text-3xl md:text-4xl">{img.title}</h3>
            </figcaption>
          </figure>
        ))}

        {/* End card */}
        <div className="shrink-0 w-[60vw] md:w-[40vw] h-[60vh] flex flex-col justify-center items-center gap-6 px-10 text-center">
          <span className="text-[10px] uppercase tracking-[0.4em] text-gold">End of Tour</span>
          <p className="font-serif text-4xl md:text-5xl italic leading-tight text-balance">
            "Every corner of Tri7 was designed to be photographed and felt."
          </p>
          <a
            href="#book"
            className="mt-4 inline-flex items-center gap-3 rounded-full border border-foreground px-6 py-3 text-xs uppercase tracking-[0.3em] hover:bg-foreground hover:text-ivory transition-colors"
          >
            Reserve Your Stay
          </a>
        </div>
      </div>
    </section>
  )
}
