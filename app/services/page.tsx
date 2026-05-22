"use client"

import { motion } from "framer-motion"
import { 
  Brain, Globe, Smartphone, Monitor, Palette, Bot, Cloud, MessageSquare, Headphones,
  Check, ArrowRight, Sparkles
} from "lucide-react"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { TiltCard } from "@/components/ui/tilt-card"
import { MagneticButton } from "@/components/ui/magnetic-button"
import { ParticleBackground } from "@/components/effects/particle-background"
import { GlowOrbs } from "@/components/effects/glow-orbs"

const services = [
  {
    icon: Brain,
    title: "AI Engineering",
    description: "Custom AI models, LLM integration, RAG systems, and AI agents built for your specific use cases. We leverage cutting-edge machine learning to solve complex business problems.",
    features: ["Custom Model Development", "LLM Integration", "RAG Systems", "AI Agents", "MLOps"],
    color: "from-accent-primary/20 to-accent-secondary/20",
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "Modern, responsive, and high-performance websites built with cutting-edge technologies. From marketing sites to complex web applications.",
    features: ["Next.js & React", "Performance Optimization", "SEO", "Accessibility", "CMS Integration"],
    color: "from-accent-secondary/20 to-accent-primary/20",
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    description: "Native and cross-platform mobile apps that deliver exceptional user experiences on iOS and Android.",
    features: ["React Native", "iOS & Android", "Offline Support", "Push Notifications", "App Store Optimization"],
    color: "from-accent-primary/20 to-accent-highlight/20",
  },
  {
    icon: Monitor,
    title: "Desktop Software",
    description: "Powerful desktop applications for Windows, macOS, and Linux with native performance and modern UI.",
    features: ["Electron & Tauri", "Native APIs", "Auto-updates", "Cross-platform", "System Integration"],
    color: "from-accent-secondary/20 to-accent-highlight/20",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Beautiful, intuitive, and conversion-focused user experiences that delight users and drive business results.",
    features: ["User Research", "Wireframing", "Prototyping", "Design Systems", "Usability Testing"],
    color: "from-accent-highlight/20 to-accent-primary/20",
  },
  {
    icon: Bot,
    title: "Automation",
    description: "Workflow automation, AI agents, and process optimization to scale your operations and reduce manual work.",
    features: ["RPA Solutions", "AI Agents", "Workflow Engine", "Integration", "Analytics"],
    color: "from-accent-primary/20 to-accent-secondary/20",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description: "Scalable cloud infrastructure, CI/CD pipelines, and DevOps best practices for reliable deployments.",
    features: ["AWS/Azure/GCP", "Kubernetes", "CI/CD", "Monitoring", "Security"],
    color: "from-accent-secondary/20 to-accent-primary/20",
  },
  {
    icon: MessageSquare,
    title: "Consulting",
    description: "Technical consulting to help you build the right solution from day one. Architecture reviews and strategy.",
    features: ["Architecture Review", "Tech Strategy", "Code Audit", "Team Augmentation", "Training"],
    color: "from-accent-highlight/20 to-accent-secondary/20",
  },
  {
    icon: Headphones,
    title: "Support & Maintenance",
    description: "Ongoing support, monitoring, and maintenance to keep your systems running smoothly 24/7.",
    features: ["24/7 Monitoring", "Bug Fixes", "Performance Tuning", "Security Updates", "SLA Support"],
    color: "from-accent-primary/20 to-accent-highlight/20",
  },
]

const process = [
  { step: "01", title: "Discovery", description: "We understand your business, goals, and technical requirements through in-depth workshops." },
  { step: "02", title: "Strategy", description: "We define the roadmap, architecture, and technology stack that best fits your needs." },
  { step: "03", title: "Design", description: "We create wireframes, prototypes, and design systems that align with your brand." },
  { step: "04", title: "Development", description: "We build your solution using agile methodologies with regular demos and feedback loops." },
  { step: "05", title: "Launch", description: "We deploy, monitor, and optimize your product for maximum performance and reliability." },
]

const techStack = [
  "React", "Next.js", "TypeScript", "Node.js", "Python", "Go",
  "PostgreSQL", "MongoDB", "Redis", "AWS", "Docker", "Kubernetes",
  "TensorFlow", "PyTorch", "OpenAI", "Stripe", "Figma", "TailwindCSS"
]

export default function ServicesPage() {
  return (
    <>
      <ParticleBackground />
      <GlowOrbs />

      {/* Hero */}
      <section className="pt-32 pb-20 relative">
        <div className="section-padding max-w-[1400px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-primary/10 border border-accent-primary/20 mb-6"
          >
            <Sparkles size={14} className="text-accent-primary" />
            <span className="text-xs font-semibold tracking-wider text-accent-primary uppercase">Our Services</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            End-to-End <span className="text-gradient">Solutions</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-text-secondary max-w-2xl mx-auto"
          >
            From concept to deployment, we deliver comprehensive engineering services that transform your vision into reality.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-spacing">
        <div className="section-padding max-w-[1400px] mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ScrollReveal key={service.title} delay={index * 0.1}>
                <TiltCard>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="glass-card p-8 h-full group"
                  >
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <service.icon size={28} className="text-accent-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <ul className="space-y-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-text-secondary">
                          <Check size={14} className="text-accent-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-spacing relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-primary/[0.02] to-transparent" />
        <div className="relative section-padding max-w-[1400px] mx-auto">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Our Process</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">A proven methodology that ensures success from start to finish.</p>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {process.map((step, index) => (
              <ScrollReveal key={step.step} delay={index * 0.1}>
                <div className="glass-card p-6 text-center h-full relative">
                  <span className="text-4xl font-bold text-accent-primary/30 absolute top-4 right-4">{step.step}</span>
                  <h3 className="text-lg font-semibold text-white mb-2 mt-4">{step.title}</h3>
                  <p className="text-sm text-text-secondary">{step.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="section-spacing">
        <div className="section-padding max-w-[1400px] mx-auto">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Technology Stack</h2>
            <p className="text-text-secondary">We use the best tools for the job.</p>
          </ScrollReveal>

          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech) => (
              <motion.div
                key={tech}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-5 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm font-medium text-text-secondary hover:text-white hover:border-accent-primary/30 transition-colors"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-spacing">
        <div className="section-padding max-w-[1400px] mx-auto text-center">
          <ScrollReveal>
            <div className="glass-card p-12 max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-white mb-4">Ready to get started?</h2>
              <p className="text-text-secondary mb-8">Let's discuss how we can help transform your business.</p>
              <MagneticButton href="/contact" variant="primary">
                <span className="flex items-center gap-2">
                  Start a Project <ArrowRight size={18} />
                </span>
              </MagneticButton>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
