"use client"

import { motion } from "framer-motion"
import { Marquee } from "@/components/ui/marquee"

const companies = [
  { name: "OpenAI", logo: "OpenAI" },
  { name: "Microsoft", logo: "Microsoft" },
  { name: "Google Cloud", logo: "Google Cloud" },
  { name: "Stripe", logo: "Stripe" },
  { name: "AWS", logo: "AWS" },
  { name: "Vercel", logo: "Vercel" },
]

function CompanyLogo({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-3 px-6 py-3">
      <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
        <span className="text-xs font-bold text-text-secondary">{name[0]}</span>
      </div>
      <span className="text-lg font-semibold text-text-secondary/60 whitespace-nowrap">
        {name}
      </span>
    </div>
  )
}

export function TrustedBySection() {
  return (
    <section className="relative py-16 border-y border-white/[0.06]">
      <div className="section-padding max-w-[1400px] mx-auto mb-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm font-medium text-text-secondary/50 uppercase tracking-widest"
        >
          Trusted by Industry Leaders
        </motion.p>
      </div>

      <Marquee speed={40}>
        {companies.map((company) => (
          <CompanyLogo key={company.name} name={company.name} />
        ))}
      </Marquee>
    </section>
  )
}
