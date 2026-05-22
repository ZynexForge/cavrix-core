import { HeroSection } from "@/components/sections/hero"
import { TrustedBySection } from "@/components/sections/trusted-by"
import { StatsSection } from "@/components/sections/stats"
import { ServicesSection } from "@/components/sections/services"
import { ProductsSection } from "@/components/sections/products"
import { FeaturedWorkSection } from "@/components/sections/featured-work"
import { WhySection } from "@/components/sections/why"
import { TestimonialsSection } from "@/components/sections/testimonials"
import { CTASection } from "@/components/sections/cta"
import { ParticleBackground } from "@/components/effects/particle-background"
import { GlowOrbs } from "@/components/effects/glow-orbs"

export default function HomePage() {
  return (
    <>
      <ParticleBackground />
      <GlowOrbs />
      <HeroSection />
      <TrustedBySection />
      <StatsSection />
      <ServicesSection />
      <ProductsSection />
      <FeaturedWorkSection />
      <WhySection />
      <TestimonialsSection />
      <CTASection />
    </>
  )
}
