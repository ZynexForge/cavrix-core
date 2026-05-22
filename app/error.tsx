"use client"

import { useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { AlertTriangle, Home, RefreshCw } from "lucide-react"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-12 max-w-lg text-center"
      >
        <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-6">
          <AlertTriangle size={32} className="text-red-400" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-4">Something went wrong</h2>
        <p className="text-text-secondary mb-8">
          We apologize for the inconvenience. Please try again or return to the homepage.
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={reset}
            className="btn-secondary flex items-center gap-2"
          >
            <RefreshCw size={16} />
            Try Again
          </button>
          <Link href="/" className="btn-primary flex items-center gap-2">
            <Home size={16} />
            Go Home
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
