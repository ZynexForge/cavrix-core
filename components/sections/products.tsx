"use client"

import { motion } from "framer-motion"
import { ArrowRight, Sparkles, Zap, Clock } from "lucide-react"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { TiltCard } from "@/components/ui/tilt-card"
import Link from "next/link"

const products = [
  {
    name: "Cavrix AI",
    tagline: "Your Intelligent AI Assistant",
    description: "For work, productivity, and automation. Built with state-of-the-art language models.",
    icon: Sparkles,
    gradient: "from-accent-primary/30 to-accent-secondary/30",
    status: "Live",
    href: "/products",
  },
  {
    name: "SpawnX",
    tagline: "Next-Gen Creation Platform",
    description: "For creators, communities, and businesses. The future of digital content creation.",
    icon: Zap,
    gradient: "from-accent-secondary/30 to-accent-highlight/30",
    status: "Beta",
    href: "/products",
  },
  {
    name: "Future Products",
    tagline: "Coming Soon",
    description: "We are building the future. Stay tuned for our upcoming products that will redefine industries.",
    icon: Clock,
    gradient: "from-accent-highlight/30 to-accent-primary/30",
    status: "Coming Soon",
    href: "/products",
  },
]

export function ProductsSection() {
  return (
    <section className="section-spacing relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-primary/[0.02] to-transparent" />

      <div className="relative section-padding max-w-[1400px] mx-auto">
        <ScrollReveal className="text-center mb-16">
          <span className="text-accent-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            Our Products
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Innovative Products
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-lg">
            Built to solve real-world problems with intelligent technology.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <ScrollReveal key={product.name} delay={index * 0.15}>
              <TiltCard tiltAmount={5}>
                <Link href={product.href}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="glass-card p-8 h-full group cursor-pointer relative overflow-hidden"
                  >
                    {/* Background gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 flex items-center justify-center">
                          <product.icon size={28} className="text-accent-primary" />
                        </div>
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-text-secondary">
                          {product.status}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-accent-primary transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-sm text-accent-primary mb-4">{product.tagline}</p>
                      <p className="text-text-secondary text-sm leading-relaxed mb-6">
                        {product.description}
                      </p>

                      <div className="flex items-center gap-2 text-sm font-medium text-white group-hover:text-accent-primary transition-colors">
                        Learn More
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
