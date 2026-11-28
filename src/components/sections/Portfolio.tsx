import { ArrowUpRight, Lightbulb } from 'lucide-react'
import { useState } from 'react'
import type { Project } from '@/config/site'
import { projects } from '@/config/site'
import { Container } from '@/components/ui/Container'
import { ProjectMockup } from '@/components/ui/ProjectMockup'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ProjectModal } from '@/components/sections/ProjectModal'

export function Portfolio() {
  const [selected, setSelected] = useState<Project | null>(null)
  const hasConcepts = projects.some((project) => project.concept)

  return (
    <Section id="realizacje" labelledBy="realizacje-title">
      <Container>
        <SectionHeading
          eyebrow="Realizacje"
          title={
            <span id="realizacje-title">
              Projekty, które <span className="text-gradient">łączą design z technologią</span>
            </span>
          }
          description="Wybrane koncepcje pokazujące mój kierunek projektowy i technologiczny. Każdy projekt to inne wyzwanie i inne rozwiązanie."
        />

        {hasConcepts && (
          <Reveal delay={0.15}>
            <p className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.02] px-4 py-2 text-xs text-faint">
              <Lightbulb className="size-3.5 shrink-0 text-amber-200/80" />
              Poniższe pozycje to projekty koncepcyjne (demonstracyjne) — miejsce na Twoje realizacje.
            </p>
          </Reveal>
        )}

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.id} as="article" delay={(i % 2) * 0.1}>
              <div className="card card-hover group flex h-full flex-col overflow-hidden p-3">
                <div className="relative overflow-hidden rounded-xl">
                  <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                    <ProjectMockup
                      variant={project.mockup}
                      url={project.url || 'projekt-koncepcyjny'}
                    />
                  </div>
                  {project.concept && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-base/80 px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-amber-200/90 uppercase backdrop-blur-md">
                      <Lightbulb className="size-2.5" />
                      Koncepcja
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-4 pt-5">
                  <h3 className="font-display text-xl font-semibold text-ink">{project.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] tracking-wide text-faint"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="group/btn inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-2 text-sm text-ink transition-all duration-300 hover:border-accent-soft/40 hover:bg-white/[0.07]"
                    >
                      Zobacz projekt
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </button>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-faint uppercase">
                      0{i + 1}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </Section>
  )
}
