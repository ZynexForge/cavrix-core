"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, ExternalLink, Filter } from "lucide-react"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { TiltCard } from "@/components/ui/tilt-card"
import { ParticleBackground } from "@/components/effects/particle-background"
import { GlowOrbs } from "@/components/effects/glow-orbs"

const categories = ["All", "SaaS", "AI Platform", "Mobile", "Web App", "Enterprise"]

const projects = [
  {
    title: "AI Analytics Dashboard",
    category: "SaaS",
    description: "Enterprise analytics platform with AI-powered insights and real-time data visualization for Fortune 500 companies.",
    tags: ["AI", "React", "Node.js", "PostgreSQL"],
    metrics: { users: "50K+", performance: "99.9%", revenue: "$2M+" },
    color: "from-accent-primary/20 to-accent-secondary/10",
  },
  {
    title: "Fintech Trading Platform",
    category: "Web App",
    description: "Secure financial technology platform with real-time trading, portfolio management, and AI-driven market predictions.",
    tags: ["Next.js", "Python", "AWS", "Security"],
    metrics: { users: "100K+", performance: "99.99%", revenue: "$5M+" },
    color: "from-accent-secondary/20 to-accent-highlight/10",
  },
  {
    title: "E-Commerce AI Suite",
    category: "Enterprise",
    description: "Scalable e-commerce platform with AI-driven recommendations, dynamic pricing, and seamless checkout experience.",
    tags: ["Shopify", "AI", "Stripe", "Kubernetes"],
    metrics: { users: "200K+", performance: "99.95%", revenue: "$10M+" },
    color: "from-accent-highlight/20 to-accent-primary/10",
  },
  {
    title: "Mobile Banking App",
    category: "Mobile",
    description: "Next-generation mobile banking with biometric security, instant transfers, and AI-powered financial insights.",
    tags: ["React Native", "Node.js", "Security", "AI"],
    metrics: { users: "500K+", performance: "99.9%", revenue: "N/A" },
    color: "from-accent-primary/20 to-accent-highlight/10",
  },
  {
    title: "Healthcare AI Platform",
    category: "AI Platform",
    description: "Medical imaging analysis and patient care optimization using advanced machine learning algorithms.",
    tags: ["Python", "TensorFlow", "HIPAA", "Cloud"],
    metrics: { users: "10K+", performance: "99.8%", revenue: "$1M+" },
    color: "from-accent-secondary/20 to-accent-primary/10",
  },
  {
    title: "Logistics Optimization",
    category: "Enterprise",
    description: "AI-powered route optimization and supply chain management for global logistics companies.",
    tags: ["Go", "Python", "AWS", "AI"],
    metrics: { users: "5K+", performance: "99.9%", revenue: "$3M+" },
    color: "from-accent-highlight/20 to-accent-secondary/10",
  },
]

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory)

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
            Our <span className="text-gradient">Work</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-text-secondary max-w-2xl mx-auto"
          >
            Explore our portfolio of enterprise-grade solutions that have transformed businesses worldwide.
          </motion.p>
        </div>
      </section>

      {/* Filter */}
      <section className="pb-12">
        <div className="section-padding max-w-[1400px] mx-auto">
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Filter size={16} className="text-text-secondary mr-2" />
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-accent-primary text-background"
                    : "bg-white/5 text-text-secondary hover:text-white hover:bg-white/10"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-spacing">
        <div className="section-padding max-w-[1400px] mx-auto">
          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <TiltCard tiltAmount={3}>
                    <div className="glass-card overflow-hidden group cursor-pointer h-full">
                      <div className={`h-48 bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-sm">
                            <ExternalLink size={24} className="text-white/50" />
                          </div>
                        </div>
                        <div className="absolute inset-0 bg-accent-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>

                      <div className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-medium text-accent-primary uppercase tracking-wider">{project.category}</span>
                          <ArrowRight size={16} className="text-text-secondary group-hover:text-white group-hover:translate-x-1 transition-all" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent-primary transition-colors">{project.title}</h3>
                        <p className="text-sm text-text-secondary mb-4 leading-relaxed">{project.description}</p>

                        {/* Metrics */}
                        <div className="grid grid-cols-3 gap-2 mb-4">
                          {Object.entries(project.metrics).map(([key, value]) => (
                            <div key={key} className="text-center p-2 rounded-lg bg-white/5">
                              <p className="text-sm font-bold text-white">{value}</p>
                              <p className="text-[10px] text-text-secondary uppercase">{key}</p>
                            </div>
                          ))}
                        </div>

                        <div className="flex gap-2 flex-wrap">
                          {project.tags.map((tag) => (
                            <span key={tag} className="px-2 py-1 rounded-md text-xs bg-white/5 text-text-secondary border border-white/10">{tag}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  )
}
