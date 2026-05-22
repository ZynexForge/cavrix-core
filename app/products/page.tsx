"use client"

import { motion } from "framer-motion"
import { Sparkles, Zap, Clock, ArrowRight, Check, Star } from "lucide-react"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { TiltCard } from "@/components/ui/tilt-card"
import { MagneticButton } from "@/components/ui/magnetic-button"
import { ParticleBackground } from "@/components/effects/particle-background"
import { GlowOrbs } from "@/components/effects/glow-orbs"

const products = [
  {
    name: "Cavrix AI",
    tagline: "Your Intelligent AI Assistant",
    description: "A powerful AI assistant designed for work, productivity, and automation. Built with state-of-the-art language models and custom training pipelines.",
    icon: Sparkles,
    status: "Live",
    features: [
      "Natural Language Processing",
      "Document Analysis & Summarization",
      "Code Generation & Review",
      "Workflow Automation",
      "Custom Model Training",
      "Enterprise Security",
    ],
    pricing: "Starting at $49/mo",
    gradient: "from-accent-primary/30 to-accent-secondary/30",
    featured: true,
  },
  {
    name: "SpawnX",
    tagline: "Next-Gen Creation Platform",
    description: "A creation platform for creators, communities, and businesses. Build, publish, and monetize content with AI-powered tools.",
    icon: Zap,
    status: "Beta",
    features: [
      "AI Content Generation",
      "Community Management",
      "Analytics Dashboard",
      "Monetization Tools",
      "API Access",
      "White-label Options",
    ],
    pricing: "Join Beta - Free",
    gradient: "from-accent-secondary/30 to-accent-highlight/30",
    featured: false,
  },
  {
    name: "Future Products",
    tagline: "Coming Soon",
    description: "We are building the future. Stay tuned for our upcoming products that will redefine industries and push the boundaries of what's possible.",
    icon: Clock,
    status: "Coming Soon",
    features: [
      "Advanced AI Agents",
      "Autonomous Systems",
      "Quantum-Ready Solutions",
      "Neural Interface Tools",
    ],
    pricing: "Stay Tuned",
    gradient: "from-accent-highlight/30 to-accent-primary/30",
    featured: false,
  },
]

export default function ProductsPage() {
  return (
    <>
      <ParticleBackground />
      <GlowOrbs />

      {/* Hero */}
      <section className="pt-32 pb-20 relative">
        <div className="section-padding max-w-[1400px] mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Our <span className="text-gradient">Products</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-text-secondary max-w-2xl mx-auto"
          >
            Innovative products built to solve real-world problems with intelligent technology.
          </motion.p>
        </div>
      </section>

      {/* Products */}
      <section className="section-spacing">
        <div className="section-padding max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ScrollReveal key={product.name} delay={index * 0.2}>
                <TiltCard tiltAmount={5}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className={`glass-card p-8 h-full relative overflow-hidden ${product.featured ? 'border-accent-primary/30' : ''}`}
                  >
                    {product.featured && (
                      <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 rounded-full bg-accent-primary/20 text-accent-primary text-xs font-semibold">
                        <Star size={12} className="fill-accent-primary" />
                        Featured
                      </div>
                    )}

                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${product.gradient} flex items-center justify-center mb-6`}>
                      <product.icon size={32} className="text-accent-primary" />
                    </div>

                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-2xl font-bold text-white">{product.name}</h3>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        product.status === 'Live' ? 'bg-green-500/20 text-green-400' :
                        product.status === 'Beta' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-white/10 text-text-secondary'
                      }`}>
                        {product.status}
                      </span>
                    </div>
                    <p className="text-accent-primary text-sm mb-4">{product.tagline}</p>
                    <p className="text-text-secondary text-sm leading-relaxed mb-6">{product.description}</p>

                    <ul className="space-y-3 mb-8">
                      {product.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-text-secondary">
                          <Check size={14} className="text-accent-primary shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="pt-6 border-t border-white/[0.06]">
                      <p className="text-lg font-bold text-white mb-4">{product.pricing}</p>
                      <MagneticButton href="/contact" variant="primary" className="w-full justify-center">
                        <span className="flex items-center gap-2">
                          {product.status === 'Coming Soon' ? 'Join Waitlist' : 'Get Started'}
                          <ArrowRight size={16} />
                        </span>
                      </MagneticButton>
                    </div>
                  </motion.div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
