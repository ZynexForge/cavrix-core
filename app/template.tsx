import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Page Title",
  description: "Page description for SEO",
}

export default function Template({ children }: { children: React.ReactNode }) {
  return children
}
