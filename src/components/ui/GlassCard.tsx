import type { ReactNode } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  tilt?: boolean
}

export function GlassCard({ children, className = '' }: GlassCardProps) {
  return <div className={`glass-card-premium rounded-md p-6 ${className}`}>{children}</div>
}
