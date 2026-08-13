import type { ReactNode } from 'react'
import './Badge.css'

interface BadgeProps {
  children: ReactNode
  tone?: 'brand' | 'accent' | 'muted'
}

export function Badge({ children, tone = 'brand' }: BadgeProps) {
  return <span className={`badge badge--${tone}`}>{children}</span>
}
