"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface SkeletonProps {
  className?: string
  width?: string | number
  height?: string | number
  circle?: boolean
}

export function Skeleton({ className, width, height, circle = false }: SkeletonProps) {
  return (
    <motion.div
      className={cn(
        "bg-white/5 animate-pulse",
        circle && "rounded-full",
        !circle && "rounded-lg",
        className
      )}
      style={{ width, height }}
      initial={{ opacity: 0.5 }}
      animate={{ opacity: [0.5, 0.8, 0.5] }}
      transition={{ duration: 2, repeat: Infinity }}
    />
  )
}
