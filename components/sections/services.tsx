"use client"

import { motion } from "framer-motion"
import { 
  Brain, 
  Globe, 
  Smartphone, 
  Monitor, 
  Palette, 
  Bot, 
  Cloud, 
  MessageSquare,
  Headphones
} from "lucide-react"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { TiltCard } from "@/components/ui/tilt-card"
import Link from "next/link"

const services = [
  {
    icon: Brain,
    title: "AI Engineering",
    description: "Custom AI models, LLM integration, RAG systems, and AI agents built for your specific use cases.",
    color: "from-accent-primary/20 to-accent-secondary/20",
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "Modern, responsive, and high-performance websites built with cutting-edge technologies.",
    color: "from-accent-secondary/20 to-accent-primary/20",
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    description: "Native and cross-platform mobile apps that deliver exceptional user experiences.",
    color: "from-accent-primary/20 to-accent-highlight/20",
  },
  {
    icon: Monitor,
    title: "Desktop Software",
    description: "Powerful desktop applications for Windows, macOS, and Linux with native performance.",
    color: "from-accent-secondary/20 to-accent-highlight/20",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Beautiful, intuitive, and conversion-focused user experiences that delight users.",
    color: "from-accent-highlight/20 to-accent-primary/20",
  },
  {
    icon: Bot,
    title: "Automation",
    description: "Workflow automation, AI agents, and process optimization to scale your operations.",
    color: "from-accent-primary/20 to-accent-secondary/20",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description: "Scalable cloud infrastructure, CI/CD pipelines, and DevOps best practices.",
    color: "from-accent-secondary/20 to-accent-primary/20",
  },
  {
    icon: MessageSquare,
    title: "Consulting",
    description: "Technical consulting to help you build the right solution from day one.",
    color: "from-accent-highlight/20 to-accent-secondary/20",
  },
  {
    icon: Headphones,
    title: "Support & Maintenance",
    description: "Ongoing support, monitoring, and maintenance to keep your systems running smoothly.",
    color: "from-accent-primary/20 to-accent-highlight/20",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="section-spacing relative">
      <div className="section-padding max-w-[1400px] mx-auto">
        <ScrollReveal className="text-center mb-16">
          <span className="text-accent-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Our Services
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-lg">
            End-to-end solutions to turn ideas into intelligent, scalable products.
          </p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} delay={index * 0.1}>
              <TiltCard>
                <Link href="/services">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="glass-card p-6 h-full group cursor-pointer"
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <service.icon size={24} className="text-accent-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-accent-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {service.description}
                    </p>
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
