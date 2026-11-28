import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Standardowa sekcja strony z jednolitym rytmem pionowym i kotwicą. */
export function Section({
  id,
  children,
  className,
  labelledBy,
}: {
  id: string
  children: ReactNode
  className?: string
  labelledBy?: string
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn('relative scroll-mt-28 py-20 sm:py-24 lg:py-32', className)}
    >
      {children}
    </section>
  )
}
