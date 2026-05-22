"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { MagneticButton } from "@/components/ui/magnetic-button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-accent-secondary/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 section-padding max-w-[1400px] mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-primary/10 border border-accent-primary/20"
            >
              <Sparkles size={14} className="text-accent-primary" />
              <span className="text-xs font-semibold tracking-wider text-accent-primary uppercase">
                AI-First Engineering Company
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight"
            >
              <span className="text-white">Engineering</span>
              <br />
              <span className="text-gradient">Intelligent</span>
              <br />
              <span className="text-white">Systems For The</span>
              <br />
              <span className="text-gradient">Future.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg text-text-secondary max-w-xl leading-relaxed"
            >
              We build AI-powered products, digital platforms, automation systems, 
              and scalable software solutions that drive real business impact.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <MagneticButton href="/contact" variant="primary">
                <span className="flex items-center gap-2">
                  Start A Project
                  <ArrowRight size={18} />
                </span>
              </MagneticButton>
              <MagneticButton href="/services" variant="secondary">
                Explore Services
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right - 3D Logo Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-80 h-80 lg:w-[450px] lg:h-[450px]">
              {/* Outer glow rings */}
              <motion.div
                className="absolute inset-0 rounded-full border border-accent-primary/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-4 rounded-full border border-accent-secondary/15"
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute inset-8 rounded-full border border-accent-primary/10"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />

              {/* Central Logo */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="relative w-48 h-48 lg:w-64 lg:h-64"
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  {/* Glow behind logo */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/30 to-accent-secondary/30 rounded-3xl blur-2xl" />

                  {/* Logo container */}
                  <div className="relative w-full h-full bg-gradient-to-br from-card-bg to-background-secondary rounded-3xl border border-white/10 flex items-center justify-center backdrop-blur-sm">
                    <div className="relative">
                      <div className="w-24 h-24 lg:w-32 lg:h-32 bg-gradient-to-br from-accent-primary to-accent-secondary rounded-2xl flex items-center justify-center shadow-[0_0_60px_rgba(0,212,255,0.3)]">
                        <span className="text-4xl lg:text-5xl font-bold text-background">C</span>
                      </div>
                      {/* Floating particles around logo */}
                      <motion.div
                        className="absolute -top-2 -right-2 w-3 h-3 bg-accent-highlight rounded-full"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <motion.div
                        className="absolute -bottom-3 -left-3 w-2 h-2 bg-accent-primary rounded-full"
                        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.8, 0.3] }}
                        transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                      />
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  )
}
