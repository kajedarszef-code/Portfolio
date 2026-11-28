import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, ExternalLink, Lightbulb, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { Project } from '@/config/site'
import { Button } from '@/components/ui/Button'
import { ProjectMockup } from '@/components/ui/ProjectMockup'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null
  onClose: () => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useLockBodyScroll(Boolean(project))

  useEffect(() => {
    if (!project) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto p-4 py-8 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="fixed inset-0 bg-base/80 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative my-auto w-full max-w-3xl overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_50px_120px_-40px_#000000]"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Zamknij szczegóły projektu"
              className="absolute top-4 right-4 z-20 grid size-10 place-items-center rounded-xl border border-line bg-base/70 text-muted backdrop-blur-md transition-colors hover:text-ink"
            >
              <X className="size-4.5" />
            </button>

            <div className="p-4 sm:p-6">
              <ProjectMockup
                variant={project.mockup}
                url={project.url || 'projekt-koncepcyjny'}
              />
            </div>

            <div className="border-t border-line px-6 pb-7 sm:px-8">
              <div className="flex flex-wrap items-center gap-2 pt-6">
                <h3
                  id="project-modal-title"
                  className="mr-auto font-display text-2xl font-semibold text-ink"
                >
                  {project.name}
                </h3>
                {project.concept && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-amber-200/90 uppercase">
                    <Lightbulb className="size-3" />
                    Projekt koncepcyjny
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {project.details}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-[11px] tracking-[0.18em] text-faint uppercase">
                  Wykorzystane technologie
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              {project.concept && (
                <p className="mt-6 rounded-xl border border-line bg-white/[0.02] p-3.5 text-xs leading-relaxed text-faint">
                  To projekt demonstracyjny, przygotowany na potrzeby tego portfolio. Podmień go na
                  własną realizację w pliku <code className="text-muted">src/config/site.ts</code>.
                </p>
              )}

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                {project.url ? (
                  <Button
                    href={project.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    trailing={<ExternalLink className="size-4" />}
                  >
                    Odwiedź stronę
                  </Button>
                ) : null}
                <Button
                  href="#kontakt"
                  variant={project.url ? 'secondary' : 'primary'}
                  onClick={onClose}
                  trailing={<ArrowUpRight className="size-4" />}
                >
                  Chcę podobny projekt
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
