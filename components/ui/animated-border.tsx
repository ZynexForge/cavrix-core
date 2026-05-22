"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface AnimatedBorderProps {
  children: React.ReactNode
  className?: string
}

export function AnimatedBorder({ children, className }: AnimatedBorderProps) {
  return (
    <div className={cn("relative rounded-xl", className)}>
      <motion.div
        className="absolute -inset-[1px] rounded-xl bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-highlight opacity-50"
        animate={{
          background: [
            "linear-gradient(0deg, #00D4FF, #2563FF, #00F5FF)",
            "linear-gradient(90deg, #00D4FF, #2563FF, #00F5FF)",
            "linear-gradient(180deg, #00D4FF, #2563FF, #00F5FF)",
            "linear-gradient(270deg, #00D4FF, #2563FF, #00F5FF)",
            "linear-gradient(360deg, #00D4FF, #2563FF, #00F5FF)",
          ],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />
      <div className="relative bg-card-bg rounded-xl">
        {children}
      </div>
    </div>
  )
}
