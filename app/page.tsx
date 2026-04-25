import { SmoothScroll } from "@/components/smooth-scroll"
import { SiteNav } from "@/components/site-nav"
import { HeroSection } from "@/components/hero-section"
import { MarqueeStrip } from "@/components/marquee-strip"
import { StorySection } from "@/components/story-section"
import { VibeSection } from "@/components/vibe-section"
import { GallerySection } from "@/components/gallery-section"
import { BookingSection } from "@/components/booking-section"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <SmoothScroll>
      <main className="relative">
        <SiteNav />
        <HeroSection />
        <MarqueeStrip />
        <StorySection />
        <VibeSection />
        <GallerySection />
        <BookingSection />
        <SiteFooter />
      </main>
    </SmoothScroll>
  )
}
