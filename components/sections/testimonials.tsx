"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { TiltCard } from "@/components/ui/tilt-card"

const testimonials = [
  {
    quote: "Cavrix Core delivered beyond our expectations. Their AI expertise and execution quality are next level. They transformed our vision into a reality faster than we thought possible.",
    author: "Alex Morgan",
    role: "CEO, Finova Inc.",
    rating: 5,
    company: "Clutch",
    reviews: "20+ Reviews",
  },
  {
    quote: "Working with Cavrix Core was a game-changer for our startup. Their technical depth and strategic thinking helped us secure our Series A funding with a product that truly impressed investors.",
    author: "Sarah Chen",
    role: "CTO, DataFlow",
    rating: 5,
    company: "Google",
    reviews: "Partner",
  },
  {
    quote: "The team's ability to understand complex requirements and translate them into elegant solutions is remarkable. Our platform's performance improved by 300% after their optimization work.",
    author: "Michael Torres",
    role: "VP Engineering, CloudScale",
    rating: 5,
    company: "AWS",
    reviews: "Enterprise",
  },
]

export function TestimonialsSection() {
  return (
    <section className="section-spacing relative">
      <div className="section-padding max-w-[1400px] mx-auto">
        <ScrollReveal className="text-center mb-16">
          <span className="text-accent-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            What Our Clients Say
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-lg">
            Trusted by startups and enterprises worldwide.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={testimonial.author} delay={index * 0.15}>
              <TiltCard tiltAmount={3}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="glass-card p-8 h-full relative"
                >
                  <Quote size={32} className="text-accent-primary/30 mb-4" />

                  <p className="text-text-secondary leading-relaxed mb-6 text-sm">
                    "{testimonial.quote}"
                  </p>

                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-white text-sm">{testimonial.author}</p>
                      <p className="text-xs text-text-secondary">{testimonial.role}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-semibold text-accent-primary">{testimonial.company}</p>
                      <p className="text-xs text-text-secondary">{testimonial.reviews}</p>
                    </div>
                  </div>
                </motion.div>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
