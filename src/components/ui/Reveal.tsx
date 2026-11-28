import { motion, useReducedMotion } from 'motion/react'
import type { Variants } from 'motion/react'
import type { ElementType, ReactNode } from 'react'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/** Opakowuje element i animuje jego pojawienie się podczas przewijania. */
export function Reveal({
  children,
  delay = 0,
  y = 26,
  className,
  as = 'div',
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  as?: 'div' | 'section' | 'li' | 'span' | 'article'
}) {
  const reduceMotion = useReducedMotion()
  const MotionTag = motion[as] as ElementType

  return (
    <MotionTag
      className={className}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </MotionTag>
  )
}

export type TextSegment = {
  text: string
  gradient?: boolean
}

const wordVariants: Variants = {
  hidden: { opacity: 0, y: '0.5em', filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: '0em',
    filter: 'blur(0px)',
    transition: { duration: 0.75, ease: EASE },
  },
}

/**
 * Animuje nagłówek słowo po słowie. Można wyróżnić fragment gradientem.
 * Renderuje element `span` — użyj wewnątrz <h1>/<h2>.
 */
export function AnimatedWords({
  segments,
  className,
  delay = 0,
  stagger = 0.045,
}: {
  segments: TextSegment[]
  className?: string
  delay?: number
  stagger?: number
}) {
  const reduceMotion = useReducedMotion()

  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduceMotion ? 0 : stagger,
        delayChildren: reduceMotion ? 0 : delay,
      },
    },
  }

  return (
    <motion.span
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      aria-label={segments.map((s) => s.text).join(' ')}
    >
      {segments.map((segment, si) =>
        segment.text.split(' ').map((word, wi) => (
          <motion.span
            key={`${si}-${wi}`}
            variants={reduceMotion ? undefined : wordVariants}
            className={
              segment.gradient ? 'text-gradient mr-[0.24em] inline-block' : 'mr-[0.24em] inline-block'
            }
            aria-hidden="true"
          >
            {word}
          </motion.span>
        )),
      )}
    </motion.span>
  )
}
