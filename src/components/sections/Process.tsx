import { processSteps } from '@/config/site'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Process() {
  return (
    <Section id="proces" labelledBy="proces-title" className="overflow-hidden">
      <Container>
        <SectionHeading
          eyebrow="Proces współpracy"
          title={
            <span id="proces-title">
              Prosty proces, <span className="text-gradient">przewidywalny efekt</span>
            </span>
          }
          description="Cztery jasne etapy prowadzą od pierwszego pomysłu do gotowej, działającej strony. Wiesz, co się dzieje na każdym z nich."
        />

        <div className="relative mt-16 grid gap-10 lg:grid-cols-4 lg:gap-6">
          {/* Linie łączące etapy */}
          <div
            aria-hidden="true"
            className="absolute top-10 bottom-0 left-[23px] w-px bg-gradient-to-b from-line-strong to-transparent lg:hidden"
          />
          <div
            aria-hidden="true"
            className="absolute top-6 right-0 left-0 hidden h-px bg-gradient-to-r from-transparent via-line-strong to-transparent lg:block"
          />

          {processSteps.map((step, i) => {
            const Icon = step.icon
            return (
              <Reveal key={step.title} delay={i * 0.1} className="relative flex gap-5 lg:block">
                <span className="relative z-10 grid size-12 shrink-0 place-items-center rounded-2xl border border-line bg-surface font-mono text-sm text-accent-soft shadow-[0_10px_30px_-16px_#000]">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className="lg:mt-7">
                  <Icon className="size-5 text-accent-soft/80" strokeWidth={1.7} />
                  <h3 className="mt-3 text-lg font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
