import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, Sparkles } from 'lucide-react'
import { useRef } from 'react'
import { hero } from '@/config/site'
import { AnimatedWords } from '@/components/ui/Reveal'
import { Aurora } from '@/components/ui/Aurora'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { ProjectMockup } from '@/components/ui/ProjectMockup'

const capabilities = [
  'Nowoczesne technologie',
  'Pełna responsywność',
  'Dbałość o detal',
  'Terminowość',
]

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const showcaseY = useTransform(scrollYProgress, [0, 1], [0, 130])
  const showcaseScale = useTransform(scrollYProgress, [0, 1], [1, 0.93])
  const showcaseRotate = useTransform(scrollYProgress, [0, 1], [0, -5])
  const showcaseOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25])

  return (
    <section
      id="start"
      ref={sectionRef}
      className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24"
    >
      {/* Tło */}
      <div aria-hidden="true" className="absolute inset-0">
        <div className="grid-bg absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_72%)]" />
        <Aurora />
      </div>

      <Container className="relative">
        <div className="flex flex-col items-center text-center">
          {/* Plakietka dostępności */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] py-1.5 pr-4 pl-1.5 backdrop-blur-sm"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-accent/25 to-accent-2/20 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-accent-soft uppercase">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
              </span>
              Online
            </span>
            <span className="text-xs text-muted sm:text-sm">{hero.availability}</span>
          </motion.div>

          {/* Nagłówek */}
          <h1 className="mt-7 max-w-5xl font-display text-[clamp(2.15rem,6.2vw,4.6rem)] leading-[1.04] font-semibold tracking-[-0.03em]">
            <AnimatedWords
              delay={0.12}
              segments={[
                { text: 'Tworzę strony internetowe, które' },
                { text: 'zamieniają pomysły w realne biznesy.', gradient: true },
              ]}
            />
          </h1>

          {/* Opis */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-2xl text-base text-muted sm:text-lg"
          >
            {hero.subtitle}
          </motion.p>

          {/* Przyciski */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
          >
            <Button
              href={hero.primaryCta.href}
              size="lg"
              className="w-full sm:w-auto"
              trailing={<ArrowRight className="size-4" />}
            >
              {hero.primaryCta.label}
            </Button>
            <Button
              href={hero.secondaryCta.href}
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
              leading={<Sparkles className="size-4 text-accent-soft" />}
            >
              {hero.secondaryCta.label}
            </Button>
          </motion.div>

          {/* Atuty */}
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
          >
            {capabilities.map((item) => (
              <li key={item} className="flex items-center gap-2 text-xs text-faint sm:text-[13px]">
                <span className="size-1 rounded-full bg-accent-soft/70" />
                {item}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Prezentacja */}
        <motion.div
          style={reduceMotion ? undefined : { y: showcaseY, scale: showcaseScale, opacity: showcaseOpacity }}
          className="relative mx-auto mt-16 max-w-4xl sm:mt-20 [perspective:1600px]"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-x-10 -top-10 bottom-0 rounded-[40px] bg-gradient-to-b from-accent/25 via-accent-2/10 to-transparent blur-3xl"
          />
          <motion.div
            style={reduceMotion ? undefined : { rotateX: showcaseRotate }}
            className="preserve-3d relative"
          >
            <ProjectMockup variant="agency" url="twojadomena.pl" className="preserve-3d" />
          </motion.div>

          {/* Zanikanie ku dołowi */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-base to-transparent"
          />
        </motion.div>
      </Container>
    </section>
  )
}
