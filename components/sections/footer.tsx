"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Instagram, Mail, Phone, MapPin } from "lucide-react"

const igTiles = ["/villa-pool.jpg", "/villa-lawn.jpg", "/villa-bonfire.jpg", "/villa-bedroom.jpg"]

export function SiteFooter() {
  return (
    <footer className="relative bg-background pt-24 pb-10 px-6 md:px-12 border-t border-border/60">
      <div className="max-w-[1600px] mx-auto">
        {/* Big wordmark */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-[28vw] md:text-[20vw] leading-none text-foreground/90 tracking-tight"
        >
          Tri<span className="italic text-gold">7</span>
        </motion.h2>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6">
          {/* Left */}
          <div className="md:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.4em] text-foreground/50 mb-4">Address</p>
            <p className="font-serif text-xl flex items-start gap-2">
              <MapPin className="h-5 w-5 mt-1 text-gold shrink-0" />
              <span>
                Tri7 Villa,
                <br />
                Tungarli Hills,
                <br />
                Lonavala, MH 410403
              </span>
            </p>
            <p className="mt-6 text-sm text-muted-foreground italic">
              © {new Date().getFullYear()} Tri7 Villa.
              <br />
              All rights reserved.
            </p>
          </div>

          {/* Center: Instagram */}
          <div className="md:col-span-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-[10px] uppercase tracking-[0.4em] text-foreground/50 inline-flex items-center gap-2">
                <Instagram className="h-3 w-3" />
                @Tri7.Villa
              </p>
              <a href="#" className="text-[10px] uppercase tracking-[0.3em] hover:text-gold transition-colors">
                Follow →
              </a>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {igTiles.map((src, i) => (
                <motion.a
                  href="#"
                  key={src}
                  whileHover={{ y: -6 }}
                  className="relative aspect-square overflow-hidden rounded-lg group"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <Image src={src} alt="" fill sizes="20vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-foreground/10 group-hover:bg-foreground/0 transition-colors" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Right: contact */}
          <div className="md:col-span-3 md:text-right flex flex-col gap-4">
            <p className="text-[10px] uppercase tracking-[0.4em] text-foreground/50">Reach Us</p>
            <a href="tel:+919876543210" className="font-serif text-xl flex items-center md:justify-end gap-2 hover:text-gold transition-colors">
              <Phone className="h-5 w-5 text-gold" />
              +91 98765 43210
            </a>
            <a href="mailto:hello@tri7.in" className="font-serif text-xl flex items-center md:justify-end gap-2 hover:text-gold transition-colors">
              <Mail className="h-5 w-5 text-gold" />
              hello@tri7.in
            </a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border/60 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p className="uppercase tracking-[0.3em]">Designed in the hills · Built with care</p>
          <p className="uppercase tracking-[0.3em]">Lonavala · Maharashtra · India</p>
        </div>
      </div>
    </footer>
  )
}
