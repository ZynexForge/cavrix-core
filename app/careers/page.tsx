"use client"

import { motion } from "framer-motion"
import { MapPin, Clock, Briefcase, Heart, Coffee, Zap, Globe, GraduationCap, ArrowRight } from "lucide-react"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { MagneticButton } from "@/components/ui/magnetic-button"
import { ParticleBackground } from "@/components/effects/particle-background"
import { GlowOrbs } from "@/components/effects/glow-orbs"

const benefits = [
  { icon: Heart, title: "Health & Wellness", description: "Comprehensive health, dental, and vision coverage for you and your family." },
  { icon: Coffee, title: "Flexible PTO", description: "Unlimited paid time off with a minimum of 20 days encouraged per year." },
  { icon: Zap, title: "Learning Budget", description: "$5,000 annual budget for courses, conferences, and professional development." },
  { icon: Globe, title: "Remote First", description: "Work from anywhere in the world. We are a fully distributed team." },
  { icon: GraduationCap, title: "Education", description: "Tuition reimbursement for degree programs and certifications." },
  { icon: Briefcase, title: "Equity", description: "Meaningful equity stake in the company for all full-time employees." },
]

const roles = [
  { title: "Senior Full Stack Developer", location: "Remote", type: "Full-time", department: "Engineering" },
  { title: "AI/ML Engineer", location: "Remote", type: "Full-time", department: "Engineering" },
  { title: "UI/UX Designer", location: "Remote", type: "Full-time", department: "Design" },
  { title: "DevOps Engineer", location: "Remote", type: "Full-time", department: "Engineering" },
  { title: "Project Manager", location: "Remote", type: "Full-time", department: "Operations" },
]

export default function CareersPage() {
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
            Join Our <span className="text-gradient">Team</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-text-secondary max-w-2xl mx-auto"
          >
            We're always looking for exceptional talent to help us build the future of intelligent systems.
          </motion.p>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-spacing">
        <div className="section-padding max-w-[1400px] mx-auto">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Why Work With Us</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">We take care of our team so they can do their best work.</p>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <ScrollReveal key={benefit.title} delay={index * 0.1}>
                <motion.div whileHover={{ y: -5 }} className="glass-card p-6 h-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 flex items-center justify-center mb-4">
                    <benefit.icon size={24} className="text-accent-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{benefit.title}</h3>
                  <p className="text-sm text-text-secondary">{benefit.description}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="section-spacing">
        <div className="section-padding max-w-[1400px] mx-auto">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Open Positions</h2>
            <p className="text-text-secondary">Find your next challenge.</p>
          </ScrollReveal>

          <div className="space-y-4">
            {roles.map((role, index) => (
              <ScrollReveal key={role.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  className="glass-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group cursor-pointer"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-accent-primary transition-colors">{role.title}</h3>
                    <div className="flex items-center gap-4 mt-2 text-sm text-text-secondary">
                      <span className="flex items-center gap-1"><MapPin size={14} /> {role.location}</span>
                      <span className="flex items-center gap-1"><Clock size={14} /> {role.type}</span>
                      <span className="px-2 py-0.5 rounded bg-white/5 text-xs">{role.department}</span>
                    </div>
                  </div>
                  <MagneticButton href="/contact" variant="secondary" className="shrink-0">
                    <span className="flex items-center gap-2">Apply Now <ArrowRight size={16} /></span>
                  </MagneticButton>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
