"use client"

import { motion } from "framer-motion"
import { ArrowRight, ExternalLink } from "lucide-react"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { TiltCard } from "@/components/ui/tilt-card"
import Link from "next/link"

const projects = [
  {
    title: "AI Dashboard",
    category: "SaaS Platform",
    description: "Enterprise analytics platform with AI-powered insights and real-time data visualization.",
    tags: ["AI", "React", "Node.js"],
    color: "from-accent-primary/20 to-accent-secondary/10",
  },
  {
    title: "Fintech Platform",
    category: "Web Application",
    description: "Secure financial technology platform with real-time trading and portfolio management.",
    tags: ["Next.js", "PostgreSQL", "AWS"],
    color: "from-accent-secondary/20 to-accent-highlight/10",
  },
  {
    title: "E-Commerce Solution",
    category: "Web Application",
    description: "Scalable e-commerce platform with AI-driven recommendations and seamless checkout.",
    tags: ["Shopify", "AI", "Stripe"],
    color: "from-accent-highlight/20 to-accent-primary/10",
  },
  {
    title: "Mobile Banking App",
    category: "Mobile Application",
    description: "Next-generation mobile banking with biometric security and instant transfers.",
    tags: ["React Native", "Node.js", "Security"],
    color: "from-accent-primary/20 to-accent-highlight/10",
  },
]

export function FeaturedWorkSection() {
  return (
    <section className="section-spacing relative">
      <div className="section-padding max-w-[1400px] mx-auto">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-accent-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
              Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Featured Work
            </h2>
          </div>
          <Link 
            href="/work" 
            className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-white transition-colors"
          >
            View All Work
            <ArrowRight size={16} />
          </Link>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ScrollReveal key={project.title} delay={index * 0.15}>
              <TiltCard tiltAmount={3}>
                <Link href="/work">
                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    className="glass-card overflow-hidden group cursor-pointer"
                  >
                    {/* Project Image Placeholder */}
                    <div className={`h-56 bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-sm">
                          <ExternalLink size={24} className="text-white/50" />
                        </div>
                      </div>
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-accent-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>

                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-medium text-accent-primary uppercase tracking-wider">
                          {project.category}
                        </span>
                        <ArrowRight size={16} className="text-text-secondary group-hover:text-white group-hover:translate-x-1 transition-all" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-text-secondary mb-4 leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex gap-2">
                        {project.tags.map((tag) => (
                          <span 
                            key={tag} 
                            className="px-3 py-1 rounded-full text-xs bg-white/5 text-text-secondary border border-white/10"
                          >
                            {tag}
                          </span>
                        ))}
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
