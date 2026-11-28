import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'lg'

export type ButtonProps = {
  children: ReactNode
  variant?: Variant
  size?: Size
  className?: string
  /** Gdy podane — renderowany jest <a href>. */
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  target?: string
  rel?: string
  disabled?: boolean
  trailing?: ReactNode
  leading?: ReactNode
  'aria-label'?: string
}

const variants: Record<Variant, string> = {
  primary:
    'group relative overflow-hidden bg-gradient-to-r from-accent via-accent-3 to-accent-2 text-white shadow-[0_10px_36px_-12px_#7c5cff99] hover:shadow-[0_16px_48px_-12px_#7c5cffcc] hover:-translate-y-0.5 active:translate-y-0',
  secondary:
    'glass text-ink hover:border-accent-soft/50 hover:bg-white/[0.07] hover:-translate-y-0.5 active:translate-y-0',
  ghost: 'text-muted hover:text-ink hover:bg-white/[0.06]',
}

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-[15px]',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  href,
  onClick,
  type = 'button',
  target,
  rel,
  disabled,
  trailing,
  leading,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em]',
    'transition-all duration-300 ease-out will-change-transform',
    'disabled:pointer-events-none disabled:opacity-50',
    sizes[size],
    variants[variant],
    className,
  )

  const inner = (
    <>
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-full"
        />
      )}
      {leading && <span className="relative z-10 flex shrink-0 items-center">{leading}</span>}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {trailing && (
        <span className="relative z-10 flex shrink-0 items-center transition-transform duration-300 group-hover:translate-x-0.5">
          {trailing}
        </span>
      )}
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className={classes}
        onClick={onClick}
      >
        {inner}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={cn(classes, variant === 'primary' && 'group')}
    >
      {inner}
    </button>
  )
}
