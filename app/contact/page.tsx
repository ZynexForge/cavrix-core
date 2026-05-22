"use client"

import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Clock, Send, Calendar, MessageSquare } from "lucide-react"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { MagneticButton } from "@/components/ui/magnetic-button"
import { ParticleBackground } from "@/components/effects/particle-background"
import { GlowOrbs } from "@/components/effects/glow-orbs"

const contactInfo = [
  { icon: Mail, label: "Email", value: "hello@cavrixcore.com" },
  { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
  { icon: MapPin, label: "Location", value: "San Francisco / Remote" },
  { icon: Clock, label: "Working Hours", value: "Mon - Fri: 9AM - 6PM EST" },
]

export default function ContactPage() {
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
            Get In <span className="text-gradient">Touch</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-text-secondary max-w-2xl mx-auto"
          >
            Let's discuss your next big idea. We're here to help you build something extraordinary.
          </motion.p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-spacing">
        <div className="section-padding max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <ScrollReveal>
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
                  <p className="text-text-secondary mb-8">
                    Reach out to us through any of these channels. We typically respond within 24 hours.
                  </p>
                </div>

                <div className="space-y-4">
                  {contactInfo.map((info) => (
                    <motion.div
                      key={info.label}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-4 p-4 glass-card"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 flex items-center justify-center shrink-0">
                        <info.icon size={18} className="text-accent-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-text-secondary uppercase tracking-wider">{info.label}</p>
                        <p className="text-sm font-medium text-white">{info.value}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Quick Actions */}
                <div className="pt-8 border-t border-white/[0.06]">
                  <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
                  <div className="flex flex-wrap gap-3">
                    <MagneticButton href="#" variant="secondary">
                      <span className="flex items-center gap-2"><Calendar size={16} /> Schedule Call</span>
                    </MagneticButton>
                    <MagneticButton href="#" variant="secondary">
                      <span className="flex items-center gap-2"><MessageSquare size={16} /> Live Chat</span>
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Contact Form */}
            <ScrollReveal delay={0.2}>
              <div className="glass-card p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Send a Message</h2>
                <form className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">Your Name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-accent-primary/50 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">Email</label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-accent-primary/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">Company (Optional)</label>
                    <input
                      type="text"
                      placeholder="Your Company"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-accent-primary/50 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">Project Type</label>
                    <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-accent-primary/50 transition-colors">
                      <option value="" className="bg-card-bg">Select a service</option>
                      <option value="ai" className="bg-card-bg">AI Engineering</option>
                      <option value="web" className="bg-card-bg">Web Development</option>
                      <option value="mobile" className="bg-card-bg">Mobile App</option>
                      <option value="design" className="bg-card-bg">UI/UX Design</option>
                      <option value="consulting" className="bg-card-bg">Consulting</option>
                      <option value="other" className="bg-card-bg">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">Tell us about your project</label>
                    <textarea
                      rows={5}
                      placeholder="Describe your project, goals, and timeline..."
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-accent-primary/50 transition-colors resize-none"
                    />
                  </div>

                  <MagneticButton variant="primary" className="w-full justify-center">
                    <span className="flex items-center gap-2">
                      <Send size={18} />
                      Send Message
                    </span>
                  </MagneticButton>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  )
}
