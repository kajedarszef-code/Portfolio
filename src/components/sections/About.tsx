import { Check, MapPin, Sparkles } from 'lucide-react'
import { aboutValues, brand, contact } from '@/config/site'
import { Container } from '@/components/ui/Container'
import { Eyebrow, SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'

const initials = brand.owner
  .split(' ')
  .map((word) => word.charAt(0))
  .join('')
  .slice(0, 2)
  .toUpperCase()

const focusAreas = [
  'Strony i aplikacje webowe',
  'Projektowanie UI/UX',
  'Frontend i backend',
  'Optymalizacja i SEO',
]

export function About() {
  return (
    <Section id="o-mnie" labelledBy="o-mnie-title">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Wizualizacja */}
          <Reveal className="lg:sticky lg:top-28">
            <div className="relative mx-auto w-full max-w-md">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-accent/20 via-transparent to-accent-2/15 blur-2xl"
              />

              <div className="card grid-bg relative overflow-hidden p-6">
                <div className="flex items-center gap-4">
                  <span className="relative grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent-2 font-display text-xl font-semibold text-white shadow-[0_10px_30px_-10px_#7c5cffaa]">
                    {initials}
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold text-ink">{brand.owner}</p>
                    <p className="font-mono text-[11px] tracking-[0.14em] text-accent-soft uppercase">
                      Freelance Web Developer
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2 rounded-xl border border-line bg-white/[0.02] px-3.5 py-2.5">
                  <MapPin className="size-4 shrink-0 text-faint" />
                  <span className="text-xs text-muted">{contact.location}</span>
                </div>

                <ul className="mt-5 flex flex-col gap-3">
                  {focusAreas.map((area) => (
                    <li key={area} className="flex items-center gap-3 text-sm text-muted">
                      <span className="grid size-5 shrink-0 place-items-center rounded-md border border-line bg-white/[0.03]">
                        <Check className="size-3 text-accent-soft" strokeWidth={2.6} />
                      </span>
                      {area}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center gap-2 border-t border-line pt-5">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                  </span>
                  <span className="text-xs text-faint">Otwarty na nowe projekty</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Treść */}
          <div>
            <SectionHeading
              eyebrow="O mnie"
              title={
                <span id="o-mnie-title">
                  Projektuję i koduję strony, które <span className="text-gradient">realnie pracują</span> na Twój biznes
                </span>
              }
            />

            <div className="mt-7 flex flex-col gap-5 text-base text-muted">
              <p>
                Prowadzę współpracę jako niezależny web developer. Zajmuję się całością: od rozmowy o
                celu projektu, przez projekt wyglądu, aż po wdrożenie i publikację gotowej strony.
              </p>
              <p>
                Każdy projekt traktuję indywidualnie — nie pracuję na gotowych szablonach. Interesuje
                mnie nie tylko to, jak strona wygląda, ale przede wszystkim to, jaką wartość wnosi dla
                Twojej firmy i jej klientów.
              </p>
            </div>

            <div className="mt-10">
              <Eyebrow>Moje podejście</Eyebrow>
            </div>

            <ul className="mt-6 grid gap-5 sm:grid-cols-2">
              {aboutValues.map((value, i) => {
                const Icon = value.icon
                return (
                  <Reveal key={value.title} as="li" delay={(i % 2) * 0.08}>
                    <div className="flex h-full gap-3.5">
                      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-white/[0.03] text-accent-soft">
                        <Icon className="size-4.5" strokeWidth={1.7} />
                      </span>
                      <div>
                        <h3 className="text-[15px] font-semibold text-ink">{value.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </ul>

            <Reveal delay={0.2}>
              <div className="mt-10 flex items-center gap-3 rounded-2xl border border-line bg-white/[0.02] p-4">
                <Sparkles className="size-5 shrink-0 text-accent-soft" />
                <p className="text-sm text-muted">
                  Nie masz jeszcze gotowej specyfikacji? To normalne — pomogę ją wspólnie ułożyć.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  )
}
