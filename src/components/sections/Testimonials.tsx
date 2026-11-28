import { Quote } from 'lucide-react'
import { testimonials } from '@/config/site'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Testimonials() {
  const hasTestimonials = testimonials.length > 0

  return (
    <Section id="opinie" labelledBy="opinie-title">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Opinie"
          title={
            <span id="opinie-title">
              Zaufanie budowane <span className="text-gradient">na efektach</span>
            </span>
          }
          description="To miejsce czeka na opinie moich klientów. Publikuję wyłącznie prawdziwe referencje i tylko za zgodą ich autorów."
        />

        {hasTestimonials ? (
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item) => (
              <Reveal key={item.author} as="li">
                <figure className="card card-hover flex h-full flex-col p-6">
                  <Quote className="size-6 text-accent-soft/60" strokeWidth={1.7} />
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                    {item.quote}
                  </blockquote>
                  <figcaption className="mt-5 border-t border-line pt-4">
                    <span className="block text-sm font-semibold text-ink">{item.author}</span>
                    <span className="mt-0.5 block font-mono text-[11px] tracking-wide text-faint">
                      {item.role}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        ) : (
          <Reveal delay={0.1}>
            <div className="card relative mx-auto mt-14 max-w-2xl overflow-hidden p-8 text-center sm:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 h-56 w-96 -translate-x-1/2 rounded-full bg-accent/15 blur-[90px]"
              />
              <div className="relative">
                <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-line bg-white/[0.03] text-accent-soft">
                  <Quote className="size-6" strokeWidth={1.7} />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                  Miejsce na Twoją opinię
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                  Ten projekt jest nowy. Gdy zrealizuję pierwsze współprace, w tym miejscu pojawią się
                  prawdziwe opinie klientów — bez wymyślonych treści i podstawionych nazwisk.
                </p>
              </div>
            </div>
          </Reveal>
        )}
      </Container>
    </Section>
  )
}
