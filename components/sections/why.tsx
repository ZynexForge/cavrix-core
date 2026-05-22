"use client"

import { motion } from "framer-motion"
import { Cpu, Shield, Gauge, Users, Layers, HeartHandshake } from "lucide-react"
import { ScrollReveal } from "@/components/ui/scroll-reveal"

const reasons = [
  {
    icon: Cpu,
    title: "AI Native",
    description: "AI-native solutions for the modern world. Every product we build is designed with intelligence at its core.",
  },
  {
    icon: Shield,
    title: "Enterprise Ready",
    description: "Security and compliance are in our DNA. We build solutions that meet the highest enterprise standards.",
  },
  {
    icon: Gauge,
    title: "Performance Focused",
    description: "Speed and efficiency are non-negotiable. We optimize every millisecond for the best user experience.",
  },
  {
    icon: Users,
    title: "Security First",
    description: "Your data security is our top priority. We implement best-in-class security practices from day one.",
  },
  {
    icon: Layers,
    title: "Scalable Architecture",
    description: "Built to scale with your business. Our architectures grow seamlessly from startup to enterprise.",
  },
  {
    icon: HeartHandshake,
    title: "Long-Term Partnership",
    description: "We don't just build and leave. We're your technology partner for the long haul.",
  },
]

export function WhySection() {
  return (
    <section className="section-spacing relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-secondary/[0.02] to-transparent" />

      <div className="relative section-padding max-w-[1400px] mx-auto">
        <ScrollReveal className="text-center mb-16">
          <span className="text-accent-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Why Cavrix Core?
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-lg">
            We combine technology, design, and strategy to deliver exceptional results.
          </p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <ScrollReveal key={reason.title} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -5 }}
                className="glass-card p-6 h-full group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <reason.icon size={24} className="text-accent-primary" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-accent-primary transition-colors">
                  {reason.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
