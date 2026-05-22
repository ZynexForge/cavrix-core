"use client"

import { cn } from "@/lib/utils"

interface DividerProps {
  className?: string
  gradient?: boolean
}

export function Divider({ className, gradient = false }: DividerProps) {
  if (gradient) {
    return (
      <div className={cn("h-px w-full bg-gradient-to-r from-transparent via-accent-primary/50 to-transparent", className)} />
    )
  }
  return <div className={cn("h-px w-full bg-white/[0.06]", className)} />
}
