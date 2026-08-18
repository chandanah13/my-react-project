import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import './Button.css'

type Variant = 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost'

interface CommonProps {
  variant?: Variant
  children: ReactNode
  className?: string
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>
type LinkButtonProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>

const classes = (variant: Variant, className?: string) =>
  ['button', `button--${variant}`, className].filter(Boolean).join(' ')

export function Button({ variant = 'primary', className, children, ...rest }: ButtonProps) {
  return (
    <button className={classes(variant, className)} {...rest}>
      {children}
    </button>
  )
}

export function LinkButton({ variant = 'primary', className, children, ...rest }: LinkButtonProps) {
  return (
    <a className={classes(variant, className)} {...rest}>
      {children}
    </a>
  )
}
