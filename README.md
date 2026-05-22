# Cavrix Core — Enterprise AI Engineering Website

**Engineering Intelligent Systems For The Future**

A premium, award-winning, enterprise-grade website built with Next.js 15, TypeScript, TailwindCSS, Framer Motion, and advanced canvas animations.

---

## 🎯 Project Overview

Cavrix Core is a world-class AI engineering company website that combines the aesthetic quality of Apple, Stripe, Linear, Vercel, Notion, Framer, and OpenAI into one cohesive premium experience.

### Target Quality Benchmarks
- **Apple** — Clean, minimal, premium product presentation
- **Stripe** — Enterprise trust, sophisticated animations
- **Linear** — Dark theme mastery, subtle glows
- **Vercel** — Developer-focused, modern interactions
- **Notion** — Content clarity, thoughtful spacing
- **Framer** — Motion design excellence
- **OpenAI** — Futuristic AI positioning

---

## 🚀 Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 15** | React framework with App Router |
| **TypeScript** | Type safety & developer experience |
| **TailwindCSS** | Utility-first styling |
| **Framer Motion** | React animations & gestures |
| **GSAP** | Advanced scroll animations (ready) |
| **Three.js / R3F** | 3D graphics (ready for integration) |
| **Shadcn UI** | Accessible component primitives |
| **Lucide Icons** | Consistent iconography |

---

## 📁 Project Structure

```
cavrix-core/
├── app/                          # Next.js App Router
│   ├── (home)/                   # Home page route group
│   │   └── page.tsx              # Landing page
│   ├── services/                 # Services page
│   ├── work/                     # Case studies / Portfolio
│   ├── products/                 # Product showcase
│   ├── about/                    # About / Company info
│   ├── careers/                  # Jobs / Hiring
│   ├── blog/                     # Publication layout
│   ├── contact/                  # Contact form
│   ├── og/                       # Open Graph image generation
│   ├── layout.tsx                # Root layout (SEO, effects)
│   ├── globals.css               # Global styles & design tokens
│   ├── sitemap.ts                # SEO sitemap
│   ├── manifest.ts               # PWA manifest
│   ├── error.tsx                 # Error boundary
│   ├── not-found.tsx             # 404 page
│   └── loading.tsx               # Loading state
│
├── components/
│   ├── ui/                       # Reusable UI primitives
│   │   ├── scroll-reveal.tsx     # Scroll-triggered animations
│   │   ├── tilt-card.tsx         # 3D hover tilt effect
│   │   ├── magnetic-button.tsx   # Cursor-following buttons
│   │   ├── animated-counter.tsx  # Number count-up animation
│   │   ├── text-reveal.tsx       # Staggered text animation
│   │   ├── marquee.tsx           # Infinite scroll marquee
│   │   ├── spotlight-card.tsx    # Mouse-following spotlight
│   │   ├── animated-border.tsx   # Gradient border animation
│   │   ├── accordion.tsx         # Collapsible content
│   │   ├── tabs.tsx              # Tab navigation
│   │   ├── toast.tsx             # Notification system
│   │   ├── tooltip.tsx           # Hover tooltips
│   │   ├── badge.tsx             # Status badges
│   │   ├── breadcrumb.tsx        # Navigation breadcrumbs
│   │   ├── skeleton.tsx          # Loading skeletons
│   │   ├── card.tsx              # Base card component
│   │   ├── section-header.tsx    # Reusable section headers
│   │   ├── gradient-text.tsx     # Animated gradient text
│   │   ├── divider.tsx           # Visual dividers
│   │   └── loading-spinner.tsx   # Loading indicator
│   │
│   ├── sections/                 # Page section components
│   │   ├── hero.tsx              # Hero with 3D logo
│   │   ├── trusted-by.tsx        # Client logo marquee
│   │   ├── stats.tsx             # Animated statistics
│   │   ├── services.tsx          # Service cards grid
│   │   ├── products.tsx          # Product showcase
│   │   ├── featured-work.tsx     # Portfolio grid
│   │   ├── why.tsx               # Value proposition
│   │   ├── testimonials.tsx      # Client testimonials
│   │   └── cta.tsx               # Call-to-action
│   │
│   ├── effects/                  # Background effects
│   │   ├── particle-background.tsx  # Interactive particles
│   │   ├── grid-background.tsx      # Animated grid
│   │   ├── glow-orbs.tsx            # Floating glow orbs
│   │   ├── noise-overlay.tsx        # Film grain texture
│   │   ├── floating-shapes.tsx      # Geometric shapes
│   │   └── scroll-progress.tsx      # Top progress bar
│   │
│   ├── navigation.tsx            # Sticky glass navigation
│   └── footer.tsx                # Multi-column footer
│
├── lib/
│   └── utils.ts                  # cn() utility & helpers
│
├── public/                       # Static assets
│   └── robots.txt                # Search engine directives
│
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
├── tailwind.config.js            # Tailwind customization
├── postcss.config.js             # PostCSS setup
├── next.config.js                # Next.js configuration
├── components.json               # Shadcn UI config
└── README.md                     # This file
```

---

## 🎨 Design System

### Color Palette
```
Background Primary:   #030712  (Deep space black)
Background Secondary: #07111F  (Slightly lighter)
Card Background:      #0B1220  (Card surfaces)
Primary Accent:       #00D4FF  (Cyan)
Secondary Accent:     #2563FF  (Electric blue)
Highlight Accent:     #00F5FF  (Bright cyan)
Text Primary:         #FFFFFF  (Pure white)
Text Secondary:       #94A3B8  (Slate gray)
Border:               rgba(255,255,255,0.08)
```

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800, 900
- **Scale**: Optimized for readability at all sizes

### Spacing
- **Section Padding**: Responsive (16px → 80px)
- **Max Width**: 1400px container
- **Component Gap**: Consistent 6-8 grid system

---

## ✨ Animation Features

### Background Effects
- **Particle Network** — Interactive canvas particles with mouse repulsion
- **Animated Grid** — Wave-animated dot grid with connecting lines
- **Glow Orbs** — Large blurred gradient orbs that float and pulse
- **Noise Overlay** — Subtle film grain texture for depth
- **Floating Shapes** — 3D geometric shapes (cubes, spheres, rings)

### Interaction Effects
- **Scroll Reveal** — Elements animate in on scroll
- **Text Reveal** — Word-by-word staggered text animation
- **Tilt Cards** — 3D perspective tilt on hover with spotlight
- **Magnetic Buttons** — Buttons that follow cursor magnetically
- **Animated Counters** — Numbers count up with easing
- **Marquee** — Infinite scrolling content

### Page Transitions
- **Scroll Progress** — Gradient progress bar at top
- **Smooth Scroll** — Lenis smooth scrolling (ready)
- **Page Transitions** — Framer Motion AnimatePresence

---

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ 
- npm / yarn / pnpm

### Installation

```bash
# Clone or extract the project
cd cavrix-core

# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

### Build for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

---

## 📱 Pages Breakdown

### Home (`/`)
1. **Hero** — 3D floating logo, gradient headline, CTAs
2. **Trusted By** — Animated client logo marquee
3. **Stats** — Animated counters (50+ projects, 30+ clients, etc.)
4. **Services** — 9 service cards with tilt effect
5. **Products** — Cavrix AI, SpawnX, Future Products
6. **Featured Work** — 4 project showcase cards
7. **Why Cavrix Core** — 6 value propositions
8. **Testimonials** — 3 client reviews with ratings
9. **CTA** — Final call-to-action section

### Services (`/services`)
- Hero with service overview
- 9 detailed service cards with features list
- 5-step process section
- Technology stack display
- Final CTA

### Work (`/work`)
- Filterable project gallery
- 6 case studies with metrics
- Category filtering (SaaS, AI, Mobile, Web, Enterprise)

### Products (`/products`)
- 3 product cards with pricing
- Feature lists
- Status badges (Live, Beta, Coming Soon)

### About (`/about`)
- Company story
- Mission & Vision
- 6 core values
- Leadership team
- Animated stats

### Careers (`/careers`)
- 6 benefits cards
- 5 open positions with apply buttons
- Remote-first messaging

### Blog (`/blog`)
- Search functionality
- Category filtering
- Featured article highlight
- Article grid with read time

### Contact (`/contact`)
- Contact information cards
- Enterprise inquiry form
- Quick action buttons

---

## 🔍 SEO & Performance

### Implemented
- ✅ Sitemap generation (`/sitemap.xml`)
- ✅ PWA Manifest
- ✅ Open Graph images (dynamic generation)
- ✅ Twitter Cards
- ✅ Robots.txt
- ✅ Canonical URLs
- ✅ Semantic HTML structure
- ✅ Meta tags for all pages

### Performance Targets
- 🎯 90+ Lighthouse Score
- 🎯 First Contentful Paint < 1.5s
- 🎯 Time to Interactive < 3s
- 🎯 Cumulative Layout Shift < 0.1

---

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus visible indicators
- Color contrast compliance (WCAG AA)
- Reduced motion support (ready)

---

## 🎭 Responsive Breakpoints

| Breakpoint | Width | Usage |
|-----------|-------|-------|
| sm | 640px | Small tablets |
| md | 768px | Tablets |
| lg | 1024px | Small desktops |
| xl | 1280px | Desktops |
| 2xl | 1536px | Large screens |

---

## 📝 Customization Guide

### Changing Colors
Edit `tailwind.config.js` and `app/globals.css`:
```js
colors: {
  background: "#030712",
  "accent-primary": "#00D4FF",
  // ... etc
}
```

### Adding New Pages
1. Create folder in `app/new-page/`
2. Add `page.tsx` with your content
3. Update `navigation.tsx` if needed

### Adding New Sections
1. Create component in `components/sections/`
2. Import and use in page file
3. Use `ScrollReveal` for entrance animations

---

## 🚦 Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy `out/` folder
```

### Self-Hosted
```bash
npm run build
npm start
```

---

## 📄 License

© 2024 Cavrix Core. All rights reserved.

---

## 🤝 Support

For questions or issues:
- Email: hello@cavrixcore.com
- Website: https://cavrixcore.com

---

**Built with precision. Engineered for impact.**
