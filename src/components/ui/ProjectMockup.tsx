import type { ReactNode } from 'react'
import type { MockupVariant } from '@/config/site'
import { cn } from '@/lib/utils'

/* -------------------------------------------------------------------------- */
/*  Pomocnicze elementy mockupu                                               */
/* -------------------------------------------------------------------------- */

function Bar({ className }: { className?: string }) {
  return <div className={cn('rounded-full bg-white/12', className)} />
}

function NavRow({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center justify-between', className)}>
      <div className="flex items-center gap-1.5">
        <span className="size-3 rounded-[5px] bg-gradient-to-br from-accent to-accent-2" />
        <Bar className="h-1.5 w-7" />
      </div>
      <div className="hidden items-center gap-2 sm:flex">
        <Bar className="h-1.5 w-6" />
        <Bar className="h-1.5 w-6" />
        <Bar className="h-1.5 w-6" />
        <span className="h-3.5 w-11 rounded-full bg-gradient-to-r from-accent to-accent-2" />
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Warianty układu                                                           */
/* -------------------------------------------------------------------------- */

function DashboardMock() {
  return (
    <div className="flex h-full w-full">
      <div className="hidden w-[24%] flex-col gap-2.5 border-r border-line/70 bg-white/[0.015] p-3 sm:flex">
        <div className="flex items-center gap-1.5">
          <span className="size-3 rounded-[5px] bg-gradient-to-br from-accent to-accent-2" />
          <Bar className="h-1.5 w-8" />
        </div>
        <div className="mt-2 flex flex-col gap-2.5">
          <Bar className="h-1.5 w-full bg-white/18" />
          <Bar className="h-1.5 w-4/5" />
          <Bar className="h-1.5 w-3/5" />
          <Bar className="h-1.5 w-4/5" />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-3">
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-lg border border-line/70 bg-white/[0.03] p-2">
              <Bar className="h-1 w-6" />
              <Bar className="mt-2 h-2.5 w-10 bg-white/20" />
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-1 items-end gap-1.5 rounded-lg border border-line/70 bg-white/[0.02] p-2.5">
          {[38, 62, 45, 78, 55, 88, 66, 96].map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className="flex-1 rounded-t-[3px] bg-gradient-to-t from-accent/25 to-accent"
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function ShopMock() {
  return (
    <div className="flex h-full w-full flex-col gap-3 p-3">
      <NavRow />
      <div className="flex items-center gap-3 rounded-lg border border-line/70 bg-gradient-to-r from-accent/15 via-white/[0.03] to-transparent p-3">
        <div className="flex-1">
          <Bar className="h-2 w-20 bg-white/22" />
          <Bar className="mt-1.5 h-1.5 w-28" />
          <span className="mt-2.5 block h-3.5 w-14 rounded-full bg-gradient-to-r from-accent to-accent-2" />
        </div>
        <div className="size-12 rounded-lg bg-gradient-to-br from-accent-2/40 to-accent/40 sm:size-14" />
      </div>
      <div className="grid flex-1 grid-cols-3 gap-2.5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-col overflow-hidden rounded-lg border border-line/70">
            <div className="flex-1 bg-gradient-to-br from-white/[0.08] to-white/[0.02]" />
            <div className="space-y-1.5 p-1.5">
              <Bar className="h-1 w-full" />
              <Bar className="h-1 w-1/2 bg-white/20" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function AgencyMock() {
  return (
    <div className="flex h-full w-full flex-col justify-between p-3">
      <NavRow />
      <div className="flex flex-1 flex-col justify-center gap-2 py-2">
        <Bar className="h-3.5 w-[78%] bg-white/22" />
        <Bar className="h-3.5 w-[52%] bg-gradient-to-r from-accent to-accent-2" />
        <Bar className="mt-1 h-1.5 w-[64%] bg-white/10" />
        <Bar className="h-1.5 w-[44%] bg-white/10" />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div className="col-span-2 h-12 rounded-lg bg-gradient-to-br from-accent/25 to-accent-2/15" />
        <div className="h-12 rounded-lg bg-white/[0.05]" />
      </div>
    </div>
  )
}

function SaasMock() {
  return (
    <div className="flex h-full w-full flex-col gap-3 p-3">
      <div className="flex items-center justify-between">
        <Bar className="h-2 w-16 bg-white/22" />
        <span className="h-3.5 w-12 rounded-full bg-gradient-to-r from-accent to-accent-2" />
      </div>
      <div className="grid flex-1 grid-cols-3 gap-2.5">
        {[0, 1, 2].map((col) => (
          <div key={col} className="flex flex-col gap-2 rounded-lg border border-line/70 bg-white/[0.02] p-2">
            <Bar className="h-1 w-10" />
            {Array.from({ length: col === 1 ? 3 : 2 }).map((_, i) => (
              <div key={i} className="space-y-1.5 rounded-md border border-line/60 bg-white/[0.04] p-1.5">
                <Bar className="h-1 w-full" />
                <Bar className="h-1 w-3/5 bg-white/10" />
                <span
                  className={cn(
                    'mt-0.5 block h-1.5 w-6 rounded-full',
                    i === 0 ? 'bg-accent/70' : 'bg-accent-2/50',
                  )}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function LandingMock() {
  return (
    <div className="flex h-full w-full flex-col items-center gap-3 p-3">
      <NavRow className="w-full" />
      <div className="flex flex-1 flex-col items-center justify-center gap-2">
        <span className="h-3 w-24 rounded-full border border-line bg-white/[0.04]" />
        <Bar className="h-3 w-[70%] bg-white/22" />
        <Bar className="h-3 w-[46%]" />
        <Bar className="mt-1 h-1.5 w-[58%] bg-white/10" />
        <span className="mt-2 h-4 w-20 rounded-full bg-gradient-to-r from-accent to-accent-2" />
      </div>
      <div className="grid w-full grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-lg border border-line/70 bg-white/[0.03] p-2">
            <span className="block size-4 rounded-md bg-gradient-to-br from-accent/60 to-accent-2/40" />
            <Bar className="mt-2 h-1 w-full" />
            <Bar className="mt-1 h-1 w-2/3" />
          </div>
        ))}
      </div>
    </div>
  )
}

function JournalMock() {
  return (
    <div className="flex h-full w-full flex-col gap-3 p-3">
      <NavRow />
      <div className="grid flex-1 grid-cols-5 gap-3">
        <div className="col-span-3 flex flex-col gap-2">
          <div className="flex-1 rounded-lg bg-gradient-to-br from-accent/20 to-accent-2/10" />
          <Bar className="h-2 w-4/5 bg-white/22" />
          <Bar className="h-1.5 w-3/5" />
        </div>
        <div className="col-span-2 flex flex-col gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-1 gap-2">
              <span className="w-1/3 rounded-md bg-white/[0.06]" />
              <div className="flex flex-1 flex-col justify-center gap-1.5">
                <Bar className="h-1 w-full" />
                <Bar className="h-1 w-2/3 bg-white/10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const mockups: Record<MockupVariant, () => ReactNode> = {
  dashboard: DashboardMock,
  shop: ShopMock,
  agency: AgencyMock,
  saas: SaasMock,
  landing: LandingMock,
  journal: JournalMock,
}

/* -------------------------------------------------------------------------- */
/*  Ramka przeglądarki                                                        */
/* -------------------------------------------------------------------------- */

export function ProjectMockup({
  variant,
  url,
  className,
}: {
  variant: MockupVariant
  url: string
  className?: string
}) {
  const Mock = mockups[variant]

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-line bg-[#0a0b11]',
        'shadow-[0_40px_90px_-50px_#000000]',
        className,
      )}
    >
      <div className="flex items-center gap-1.5 border-b border-line/80 bg-white/[0.02] px-3 py-2.5">
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/12" />
        <span className="size-2 rounded-full bg-white/10" />
        <div className="ml-2 flex h-5 flex-1 items-center gap-1.5 rounded-md border border-line/70 bg-white/[0.03] px-2">
          <span className="size-1.5 shrink-0 rounded-full bg-emerald-400/70" />
          <span className="truncate font-mono text-[9px] text-faint">{url}</span>
        </div>
      </div>
      <div className="aspect-[16/10] w-full">
        <Mock />
      </div>
    </div>
  )
}
