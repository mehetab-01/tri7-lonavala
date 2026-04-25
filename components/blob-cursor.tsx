"use client"

import { useEffect, useRef } from "react"

export function BlobCursor() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let mouseX = 0
    let mouseY = 0
    let posX = 0
    let posY = 0

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest("a, button, [data-cursor='hover']")) {
        el.style.width = "64px"
        el.style.height = "64px"
        el.style.background = "oklch(0.35 0.06 145 / 0.3)"
      } else {
        el.style.width = "24px"
        el.style.height = "24px"
        el.style.background = "oklch(0.78 0.13 80 / 0.5)"
      }
    }

    let raf = 0
    const loop = () => {
      posX += (mouseX - posX) * 0.18
      posY += (mouseY - posY) * 0.18
      el.style.transform = `translate(${posX}px, ${posY}px) translate(-50%, -50%)`
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener("mousemove", onMove)
    window.addEventListener("mouseover", onOver)
    raf = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mouseover", onOver)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <div ref={ref} className="blob-cursor" aria-hidden="true" />
}
