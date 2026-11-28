import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { brand, navLinks } from '@/config/site'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { cn } from '@/lib/utils'

const sectionIds = navLinks.map((link) => link.href.replace('#', ''))

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="#start"
      onClick={onClick}
      className="group flex items-center gap-2.5"
      aria-label={`${brand.name} ${brand.suffix} — strona główna`}
    >
      <span className="relative grid size-9 place-items-center rounded-xl border border-line bg-white/[0.03]">
        <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-accent/30 to-accent-2/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <svg viewBox="0 0 24 24" className="relative size-4" fill="none" aria-hidden="true">
          <path
            d="M7 5v12h10"
            stroke="url(#logoGrad)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="17" cy="8" r="1.8" fill="url(#logoGrad)" />
          <defs>
            <linearGradient id="logoGrad" x1="0" y1="0" x2="24" y2="24">
              <stop stopColor="#A08CFF" />
              <stop offset="1" stopColor="#4D8DFF" />
            </linearGradient>
          </defs>
        </svg>
      </span>
      <span className="font-display text-[17px] font-semibold tracking-[-0.02em] text-ink">
        {brand.name}
        {brand.suffix && (
          <span className="text-faint transition-colors duration-300 group-hover:text-accent-soft">
            {brand.suffix}
          </span>
        )}
      </span>
    </a>
  )
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useScrollSpy(sectionIds)

  useLockBodyScroll(menuOpen)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 pt-3">
        <Container>
          <nav
            className={cn(
              'flex items-center justify-between gap-4 rounded-2xl px-3 py-2 transition-all duration-500',
              scrolled
                ? 'glass shadow-[0_18px_50px_-30px_#000000]'
                : 'border border-transparent bg-transparent',
            )}
          >
            <Logo />

            {/* Nawigacja desktop */}
            <ul className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => {
                const isActive = activeId === link.href.replace('#', '')
                return (
                  <li key={link.href} className="relative">
                    <a
                      href={link.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        'relative z-10 block rounded-full px-3.5 py-2 text-sm transition-colors duration-300',
                        isActive ? 'text-ink' : 'text-muted hover:text-ink',
                      )}
                    >
                      {link.label}
                    </a>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full border border-line bg-white/[0.06]"
                      />
                    )}
                  </li>
                )
              })}
            </ul>

            <div className="flex items-center gap-2">
              <Button
                href="#kontakt"
                size="md"
                className="hidden md:inline-flex"
                trailing={<ArrowUpRight className="size-4" />}
              >
                Porozmawiajmy o projekcie
              </Button>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Otwórz menu"
                aria-expanded={menuOpen}
                className="grid size-10 place-items-center rounded-xl border border-line bg-white/[0.03] text-ink transition-colors hover:border-accent-soft/40 hover:bg-white/[0.07] md:hidden"
              >
                <Menu className="size-5" />
              </button>
            </div>
          </nav>
        </Container>
      </header>

      {/* Menu mobilne */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[80] md:hidden"
          >
            <div className="absolute inset-0 bg-base/95 backdrop-blur-xl" />
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-full flex-col"
            >
              <Container className="flex items-center justify-between py-5">
                <Logo onClick={() => setMenuOpen(false)} />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Zamknij menu"
                  className="grid size-10 place-items-center rounded-xl border border-line bg-white/[0.03] text-ink"
                >
                  <X className="size-5" />
                </button>
              </Container>

              <Container className="flex flex-1 flex-col justify-between pb-8">
                <ul className="mt-4 flex flex-col">
                  {navLinks.map((link, i) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.06 * i + 0.05, duration: 0.45 }}
                      className="border-b border-line/70"
                    >
                      <a
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center justify-between py-4 font-display text-2xl font-medium text-ink"
                      >
                        {link.label}
                        <ArrowUpRight className="size-5 self-center text-faint" />
                      </a>
                    </motion.li>
                  ))}
                </ul>

                <Button
                  href="#kontakt"
                  size="lg"
                  className="w-full"
                  onClick={() => setMenuOpen(false)}
                  trailing={<ArrowUpRight className="size-4" />}
                >
                  Porozmawiajmy o projekcie
                </Button>
              </Container>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
