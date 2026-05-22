"use client"

import { motion } from "framer-motion"
import { ArrowRight, Calendar } from "lucide-react"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { MagneticButton } from "@/components/ui/magnetic-button"

export function CTASection() {
  return (
    <section className="section-spacing relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[400px] bg-gradient-to-r from-accent-primary/10 via-accent-secondary/10 to-accent-primary/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative section-padding max-w-[1400px] mx-auto">
        <ScrollReveal className="text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-12 lg:p-20 max-w-4xl mx-auto"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to build the{" "}
              <span className="text-gradient">future?</span>
            </h2>
            <p className="text-text-secondary text-lg mb-8 max-w-xl mx-auto">
              Let's turn your idea into an intelligent product. Start your project today.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <MagneticButton href="/contact" variant="primary">
                <span className="flex items-center gap-2">
                  Start a Project
                  <ArrowRight size={18} />
                </span>
              </MagneticButton>
              <MagneticButton href="/contact" variant="secondary">
                <span className="flex items-center gap-2">
                  <Calendar size={18} />
                  Schedule a Call
                </span>
              </MagneticButton>
            </div>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  )
}
