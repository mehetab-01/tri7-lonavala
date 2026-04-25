"use client"

import { motion } from "framer-motion"
import { Instagram, Mail, Phone, MessageCircle } from "lucide-react"

const igTiles = [
  "/images/pool-deck.jpg",
  "/images/master-suite.jpg",
  "/images/bonfire-pit.jpg",
  "/images/forest-lawn.jpg",
]

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="relative bg-forest text-ivory pt-24 pb-12 px-6 md:px-10 overflow-hidden"
    >
      {/* Big watermark */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none select-none absolute -bottom-10 left-1/2 -translate-x-1/2 font-serif text-[28vw] leading-none text-ivory/[0.04] tracking-tighter"
      >
        TRI7
      </motion.div>

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 items-start"
        >
          {/* Left */}
          <div>
            <p className="font-serif text-3xl tracking-[0.2em]">
              TRI<span className="text-gold">7</span>
            </p>
            <p className="mt-4 text-ivory/60 max-w-xs leading-relaxed">
              A private mountain retreat tucked into the Sahyadri ranges of Lonavala. Booked whole. Felt entirely.
            </p>
            <p className="mt-8 text-xs tracking-[0.3em] uppercase text-ivory/50">
              © {new Date().getFullYear()} Tri7 Villa · Lonavala
            </p>
          </div>

          {/* Center — instagram */}
          <div>
            <div className="flex items-center gap-3 text-xs tracking-[0.3em] uppercase text-gold">
              <Instagram size={14} /> Live from Tri7
            </div>
            <div className="mt-5 grid grid-cols-4 gap-2">
              {igTiles.map((src, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -4 }}
                  className="group relative aspect-square overflow-hidden rounded-lg border border-ivory/10"
                >
                  <img
                    src={src || "/placeholder.svg"}
                    alt="Tri7 Instagram"
                    className="h-full w-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-forest/30 group-hover:bg-forest/0 transition-colors backdrop-blur-[1px] group-hover:backdrop-blur-0" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Right — contact */}
          <div className="md:text-right">
            <p className="text-xs tracking-[0.3em] uppercase text-gold">Reach Us</p>
            <a
              href="https://wa.me/919999999999"
              className="mt-5 inline-flex items-center gap-3 md:flex-row-reverse text-lg hover:text-gold transition-colors"
            >
              <Phone size={16} /> +91 99999 99999
            </a>
            <a
              href="mailto:stay@tri7villa.com"
              className="mt-3 inline-flex items-center gap-3 md:flex-row-reverse text-lg hover:text-gold transition-colors"
            >
              <Mail size={16} /> stay@tri7villa.com
            </a>
            <p className="mt-8 text-sm text-ivory/50 leading-relaxed">
              Survey No. 47, <br /> Tungarli, Lonavala — 410403
            </p>
          </div>
        </motion.div>

        <div className="relative mt-20 pt-6 border-t border-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/40 tracking-wider">
          <p>Crafted with intention.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold transition-colors">Privacy</a>
            <a href="#" className="hover:text-gold transition-colors">House Rules</a>
            <a href="#" className="hover:text-gold transition-colors">FAQ</a>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp FAB */}
      <motion.a
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        initial={{ scale: 0, y: 80 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 280, damping: 18, delay: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_15px_40px_-10px_rgba(37,211,102,0.6)]"
      >
        <MessageCircle size={24} />
        <span className="absolute inset-0 rounded-full animate-ping bg-[#25d366]/30" />
      </motion.a>
    </footer>
  )
}
