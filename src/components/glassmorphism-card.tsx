import { cn } from "../lib/utils"
import type { ReactNode } from "react"

interface GlassmorphismCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  glow?: boolean
}

export function GlassmorphismCard({ children, className, hover = false, glow = false }: GlassmorphismCardProps) {
  return (
    <div className={cn("glass-card p-6", hover && "glass-hover cursor-pointer", glow && "animate-glow", className)}>
      {children}
    </div>
  )
}
