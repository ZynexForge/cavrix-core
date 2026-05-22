"use client"

import { motion } from "framer-motion"
import { Search, Calendar, ArrowRight, Tag } from "lucide-react"
import { useState } from "react"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { TiltCard } from "@/components/ui/tilt-card"
import { ParticleBackground } from "@/components/effects/particle-background"
import { GlowOrbs } from "@/components/effects/glow-orbs"

const categories = ["All", "AI Engineering", "Web Development", "Design", "DevOps", "Product"]

const articles = [
  {
    title: "The Future of AI in Software Development",
    excerpt: "How artificial intelligence is transforming the way we build, test, and deploy software applications.",
    category: "AI Engineering",
    date: "Dec 15, 2024",
    readTime: "8 min read",
    featured: true,
  },
  {
    title: "Building Scalable Web Applications with Next.js",
    excerpt: "A comprehensive guide to architecting performant and scalable web applications using modern frameworks.",
    category: "Web Development",
    date: "Dec 10, 2024",
    readTime: "12 min read",
    featured: false,
  },
  {
    title: "UI/UX Design Principles for Better Conversion",
    excerpt: "Key design strategies that can significantly improve user engagement and conversion rates.",
    category: "Design",
    date: "Dec 5, 2024",
    readTime: "6 min read",
    featured: false,
  },
  {
    title: "AI Automation: Boost Productivity 10x",
    excerpt: "How to implement AI-powered automation in your workflow to achieve unprecedented productivity gains.",
    category: "AI Engineering",
    date: "Nov 28, 2024",
    readTime: "10 min read",
    featured: false,
  },
  {
    title: "How We Build Secure Products",
    excerpt: "Our approach to security-first development and the practices that keep our clients' data safe.",
    category: "DevOps",
    date: "Nov 20, 2024",
    readTime: "7 min read",
    featured: false,
  },
  {
    title: "Choosing the Right Tech Stack in 2024",
    excerpt: "An analysis of modern technology stacks and how to choose the best one for your project.",
    category: "Web Development",
    date: "Nov 15, 2024",
    readTime: "9 min read",
    featured: false,
  },
]

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredArticles = articles.filter(article => {
    const matchesCategory = activeCategory === "All" || article.category === activeCategory
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const featuredArticle = articles.find(a => a.featured)

  return (
    <>
      <ParticleBackground />
      <GlowOrbs />

      {/* Hero */}
      <section className="pt-32 pb-20 relative">
        <div className="section-padding max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Our <span className="text-gradient">Blog</span>
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Insights, tutorials, and updates from our team.
            </p>
          </motion.div>

          {/* Search & Filter */}
          <div className="flex flex-col sm:flex-row gap-4 max-w-3xl mx-auto">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-accent-primary/50"
              />
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeCategory === category
                    ? "bg-accent-primary text-background"
                    : "bg-white/5 text-text-secondary hover:text-white hover:bg-white/10"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && activeCategory === "All" && !searchQuery && (
        <section className="pb-12">
          <div className="section-padding max-w-[1400px] mx-auto">
            <ScrollReveal>
              <TiltCard tiltAmount={2}>
                <div className="glass-card overflow-hidden">
                  <div className="h-64 bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl font-bold text-white/10">FEATURED</span>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 rounded-full bg-accent-primary/20 text-accent-primary text-xs font-semibold">{featuredArticle.category}</span>
                      <span className="flex items-center gap-1 text-sm text-text-secondary"><Calendar size={14} /> {featuredArticle.date}</span>
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-3 hover:text-accent-primary transition-colors cursor-pointer">{featuredArticle.title}</h2>
                    <p className="text-text-secondary mb-4">{featuredArticle.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">{featuredArticle.readTime}</span>
                      <span className="flex items-center gap-2 text-sm font-medium text-accent-primary cursor-pointer">
                        Read More <ArrowRight size={16} />
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section className="section-spacing">
        <div className="section-padding max-w-[1400px] mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.filter(a => !a.featured || activeCategory !== "All" || searchQuery).map((article, index) => (
              <ScrollReveal key={article.title} delay={index * 0.1}>
                <TiltCard tiltAmount={3}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="glass-card overflow-hidden group cursor-pointer h-full"
                  >
                    <div className="h-40 bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Tag size={24} className="text-white/20" />
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-xs font-medium text-accent-primary">{article.category}</span>
                        <span className="text-xs text-text-secondary">{article.date}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-accent-primary transition-colors">{article.title}</h3>
                      <p className="text-sm text-text-secondary mb-4">{article.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-text-secondary">{article.readTime}</span>
                        <ArrowRight size={16} className="text-text-secondary group-hover:text-accent-primary group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  </motion.div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
