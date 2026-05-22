import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ScrollProgress } from "@/components/effects/scroll-progress"
import { NoiseOverlay } from "@/components/effects/noise-overlay"

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Cavrix Core — Engineering Intelligent Systems For The Future",
    template: "%s | Cavrix Core",
  },
  description: "We build AI-powered products, digital platforms, automation systems, and scalable software solutions that drive real business impact.",
  keywords: ["AI Engineering", "Software Development", "Digital Platforms", "Automation", "Enterprise Software", "Next.js", "React", "TypeScript"],
  authors: [{ name: "Cavrix Core" }],
  creator: "Cavrix Core",
  publisher: "Cavrix Core",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://cavrixcore.com",
    siteName: "Cavrix Core",
    title: "Cavrix Core — Engineering Intelligent Systems For The Future",
    description: "We build AI-powered products, digital platforms, automation systems, and scalable software solutions that drive real business impact.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Cavrix Core - AI Engineering Company",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cavrix Core — Engineering Intelligent Systems For The Future",
    description: "We build AI-powered products, digital platforms, automation systems, and scalable software solutions that drive real business impact.",
    images: ["/og-image.jpg"],
    creator: "@cavrixcore",
  },
  verification: {
    google: "your-google-verification-code",
  },
  alternates: {
    canonical: "https://cavrixcore.com",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-background text-white min-h-screen`}>
        <ScrollProgress />
        <NoiseOverlay />
        <Navigation />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
