"use client"

const items = [
  "Infinity Pool",
  "Bonfire Nights",
  "Mountain Views",
  "Private Caretaker",
  "Zero Crowds",
  "BBQ Terrace",
  "Forest Lawn",
  "Open Skies",
]

export function MarqueeStrip() {
  return (
    <section
      aria-hidden
      className="relative border-y border-border bg-sand py-6 overflow-hidden"
    >
      <div className="flex marquee-track whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center px-8">
            <span className="font-serif text-3xl md:text-5xl italic text-forest/90">
              {item}
            </span>
            <span className="mx-8 text-gold text-2xl">✦</span>
          </div>
        ))}
      </div>
    </section>
  )
}
