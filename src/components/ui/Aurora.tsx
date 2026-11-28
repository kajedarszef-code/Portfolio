import { cn } from '@/lib/utils'

/** Dekoracyjne, rozmyte plamy światła w tle sekcji. */
export function Aurora({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
    >
      <div className="animate-aurora absolute -top-48 left-1/2 h-[520px] w-[min(90vw,820px)] -translate-x-1/2 rounded-full bg-accent/25 blur-[130px]" />
      <div className="animate-float absolute top-1/3 -left-40 h-[420px] w-[560px] rounded-full bg-accent-2/20 blur-[140px]" />
      <div className="absolute -right-32 bottom-0 h-[380px] w-[520px] rounded-full bg-accent-3/15 blur-[130px]" />
    </div>
  )
}
