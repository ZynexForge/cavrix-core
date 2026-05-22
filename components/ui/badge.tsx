"use client"

import { cn } from "@/lib/utils"

interface BadgeProps {
  children: React.ReactNode
  variant?: "default" | "primary" | "secondary" | "outline" | "ghost"
  className?: string
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  const variants = {
    default: "bg-white/10 text-white border-white/10",
    primary: "bg-accent-primary/20 text-accent-primary border-accent-primary/30",
    secondary: "bg-accent-secondary/20 text-accent-secondary border-accent-secondary/30",
    outline: "bg-transparent text-text-secondary border-white/20",
    ghost: "bg-transparent text-text-secondary border-transparent",
  }

  return (
    <span className={cn(
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
      variants[variant],
      className
    )}>
      {children}
    </span>
  )
}
