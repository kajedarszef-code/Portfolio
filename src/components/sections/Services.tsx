import { ArrowUpRight, Check } from 'lucide-react'
import { services } from '@/config/site'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Services() {
  return (
    <Section id="uslugi" labelledBy="uslugi-title">
      <Container>
        <SectionHeading
          eyebrow="Usługi"
          title={
            <span id="uslugi-title">
              Kompleksowe wsparcie <span className="text-gradient">na każdym etapie</span> projektu
            </span>
          }
          description="Od pojedynczego landing page’a po rozbudowane aplikacje webowe. Wybierz zakres, który odpowiada Twoim potrzebom — resztą zajmę się ja."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <Reveal key={service.title} as="article" delay={(i % 3) * 0.08}>
                <div className="card card-hover group flex h-full flex-col p-6">
                  {/* Poświata pojawiająca się na hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[1.25rem] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background:
                        'radial-gradient(420px circle at 50% 0%, #7c5cff1f, transparent 70%)',
                    }}
                  />

                  <div className="relative flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-xl border border-line bg-gradient-to-br from-white/[0.09] to-white/[0.02] text-accent-soft transition-colors duration-300 group-hover:border-accent-soft/40 group-hover:text-ink">
                      <Icon className="size-5.5" strokeWidth={1.7} />
                    </span>
                    <ArrowUpRight className="size-5 translate-y-1 text-faint opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:text-accent-soft group-hover:opacity-100" />
                  </div>

                  <h3 className="relative mt-5 text-lg font-semibold text-ink">{service.title}</h3>
                  <p className="relative mt-2.5 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>

                  <ul className="relative mt-5 flex flex-col gap-2 border-t border-line pt-5">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-center gap-2.5 text-[13px] text-faint">
                        <Check className="size-3.5 shrink-0 text-accent-soft/80" strokeWidth={2.5} />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
