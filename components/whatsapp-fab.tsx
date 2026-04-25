"use client"

import { motion } from "framer-motion"
import { MessageCircle } from "lucide-react"

export function WhatsappFab() {
  return (
    <motion.a
      href="https://wa.me/919876543210"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, rotate: -45 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 14, delay: 1.5 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-50 h-14 w-14 md:h-16 md:w-16 rounded-full bg-forest text-ivory flex items-center justify-center shadow-[0_10px_40px_-10px_rgba(26,46,26,0.6)] hover:bg-forest-soft transition-colors"
      aria-label="Chat with us on WhatsApp"
    >
      <span className="absolute inset-0 rounded-full bg-forest animate-ping opacity-20" />
      <MessageCircle className="relative h-6 w-6 md:h-7 md:w-7" />
    </motion.a>
  )
}
