import { techStack } from '@/config/site'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function TechStack() {
  return (
    <Section id="technologie" labelledBy="technologie-title" className="overflow-hidden">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Technologie"
          title={
            <span id="technologie-title">
              Narzędzia, na których <span className="text-gradient">buduję projekty</span>
            </span>
          }
          description="Sprawdzony, nowoczesny stos technologiczny — dobierany do skali i charakteru każdego projektu."
        />

        <ul className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {techStack.map((tech, i) => {
            const Icon = tech.icon
            return (
              <Reveal key={tech.name} as="li" delay={(i % 3) * 0.06}>
                <div className="card card-hover group flex h-full flex-col items-center gap-3 p-6 text-center">
                  <span className="grid size-12 place-items-center rounded-xl border border-line bg-white/[0.03] text-muted transition-all duration-300 group-hover:border-accent-soft/40 group-hover:text-accent-soft">
                    <Icon className="size-6" strokeWidth={1.6} />
                  </span>
                  <span className="font-display text-base font-semibold text-ink">{tech.name}</span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-faint uppercase">
                    {tech.category}
                  </span>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </Container>
    </Section>
  )
}
