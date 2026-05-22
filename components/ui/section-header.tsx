"use client"

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  align?: "left" | "center" | "right"
  className?: string
}

export function SectionHeader({ eyebrow, title, description, align = "center", className }: SectionHeaderProps) {
  const alignments = {
    left: "text-left",
    center: "text-center mx-auto",
    right: "text-right ml-auto",
  }

  return (
    <ScrollReveal className={cn("max-w-3xl", alignments[align], className)}>
      {eyebrow && (
        <span className="text-accent-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-text-secondary text-lg max-w-2xl mx-auto">
          {description}
        </p>
      )}
    </ScrollReveal>
  )
}
