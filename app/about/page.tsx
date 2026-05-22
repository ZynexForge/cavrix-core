"use client"

import { motion } from "framer-motion"
import { Target, Eye, Heart, Users, Award, Rocket } from "lucide-react"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { AnimatedCounter } from "@/components/ui/animated-counter"
import { ParticleBackground } from "@/components/effects/particle-background"
import { GlowOrbs } from "@/components/effects/glow-orbs"

const values = [
  { icon: Target, title: "Excellence", description: "We strive for excellence in every line of code, every design pixel, and every client interaction." },
  { icon: Eye, title: "Innovation", description: "We push boundaries and explore new technologies to deliver cutting-edge solutions." },
  { icon: Heart, title: "Integrity", description: "We operate with transparency, honesty, and ethical standards in all our engagements." },
  { icon: Users, title: "Collaboration", description: "We believe the best results come from close partnership with our clients and within our team." },
  { icon: Award, title: "Quality", description: "We never compromise on quality. Every deliverable meets the highest standards." },
  { icon: Rocket, title: "Impact", description: "We measure success by the real business impact we create for our clients." },
]

const leadership = [
  { name: "Alex Rivera", role: "CEO & Founder", bio: "Former Google engineer with 15+ years in AI and distributed systems." },
  { name: "Sarah Chen", role: "CTO", bio: "Ex-Microsoft Principal Engineer, expert in scalable architecture and ML systems." },
  { name: "Michael Torres", role: "Head of Design", bio: "Previously led design at Stripe, passionate about human-centered AI interfaces." },
  { name: "Emily Watson", role: "VP Engineering", bio: "Former Amazon Principal Engineer, specializes in high-performance systems." },
]

export default function AboutPage() {
  return (
    <>
      <ParticleBackground />
      <GlowOrbs />

      {/* Hero */}
      <section className="pt-32 pb-20 relative">
        <div className="section-padding max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                About <span className="text-gradient">Cavrix Core</span>
              </h1>
              <p className="text-lg text-text-secondary leading-relaxed mb-6">
                We are a team of engineers, designers, and innovators passionate about building intelligent products that make a difference. From AI systems to full-scale platforms, we partner with businesses to bring ideas to life.
              </p>
              <p className="text-text-secondary leading-relaxed">
                Founded in 2020, we've grown from a small team of 3 to a global engineering company serving clients across 10+ industries. Our mission is to democratize AI technology and make it accessible to businesses of all sizes.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="glass-card p-6 text-center">
                <div className="text-3xl font-bold text-gradient mb-1">
                  <AnimatedCounter end={50} suffix="+" />
                </div>
                <p className="text-sm text-text-secondary">Projects Completed</p>
              </div>
              <div className="glass-card p-6 text-center">
                <div className="text-3xl font-bold text-gradient mb-1">
                  <AnimatedCounter end={30} suffix="+" />
                </div>
                <p className="text-sm text-text-secondary">Team Members</p>
              </div>
              <div className="glass-card p-6 text-center">
                <div className="text-3xl font-bold text-gradient mb-1">
                  <AnimatedCounter end={5} suffix="+" />
                </div>
                <p className="text-sm text-text-secondary">Years of Experience</p>
              </div>
              <div className="glass-card p-6 text-center">
                <div className="text-3xl font-bold text-gradient mb-1">
                  <AnimatedCounter end={100} suffix="%" />
                </div>
                <p className="text-sm text-text-secondary">Commitment</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-spacing">
        <div className="section-padding max-w-[1400px] mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <ScrollReveal>
              <div className="glass-card p-8 h-full">
                <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
                <p className="text-text-secondary leading-relaxed">
                  To empower businesses with intelligent technology solutions that drive growth, efficiency, and innovation. We believe AI should be accessible, practical, and transformative for every organization.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="glass-card p-8 h-full">
                <h2 className="text-2xl font-bold text-white mb-4">Our Vision</h2>
                <p className="text-text-secondary leading-relaxed">
                  To be the global leader in AI-first engineering, known for delivering products that don't just meet expectations but redefine what's possible. We envision a world where every business leverages AI to its full potential.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-spacing relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-primary/[0.02] to-transparent" />
        <div className="relative section-padding max-w-[1400px] mx-auto">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Our Values</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">The principles that guide everything we do.</p>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <ScrollReveal key={value.title} delay={index * 0.1}>
                <motion.div whileHover={{ y: -5 }} className="glass-card p-6 h-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 flex items-center justify-center mb-4">
                    <value.icon size={24} className="text-accent-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                  <p className="text-sm text-text-secondary">{value.description}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-spacing">
        <div className="section-padding max-w-[1400px] mx-auto">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Leadership Team</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">Meet the experts driving our vision forward.</p>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((person, index) => (
              <ScrollReveal key={person.name} delay={index * 0.1}>
                <motion.div whileHover={{ y: -5 }} className="glass-card p-6 text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-accent-primary">{person.name[0]}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-1">{person.name}</h3>
                  <p className="text-sm text-accent-primary mb-2">{person.role}</p>
                  <p className="text-xs text-text-secondary">{person.bio}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
