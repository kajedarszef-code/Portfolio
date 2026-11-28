import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { brand, contact, navLinks, services, socials } from '@/config/site'
import { Container } from '@/components/ui/Container'
import { SocialIcon } from '@/components/ui/BrandIcons'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const visibleSocials = socials.filter((s) => s.href.trim() !== '')

  return (
    <footer className="relative overflow-hidden border-t border-line bg-base-2">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[min(90vw,760px)] -translate-x-1/2 rounded-full bg-accent/12 blur-[120px]"
      />

      <Container className="relative py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Marka */}
          <div className="max-w-xs">
            <a href="#start" className="flex items-center gap-2.5" aria-label={`${brand.name} — strona główna`}>
              <span className="grid size-9 place-items-center rounded-xl border border-line bg-white/[0.03]">
                <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden="true">
                  <path
                    d="M7 5v12h10"
                    stroke="url(#footerLogoGrad)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="17" cy="8" r="1.8" fill="url(#footerLogoGrad)" />
                  <defs>
                    <linearGradient id="footerLogoGrad" x1="0" y1="0" x2="24" y2="24">
                      <stop stopColor="#A08CFF" />
                      <stop offset="1" stopColor="#4D8DFF" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              <span className="font-display text-[17px] font-semibold tracking-[-0.02em] text-ink">
                {brand.name}
                {brand.suffix && <span className="text-faint">{brand.suffix}</span>}
              </span>
            </a>

            <p className="mt-4 text-sm text-muted">{brand.tagline}</p>

            {visibleSocials.length > 0 && (
              <ul className="mt-6 flex items-center gap-2.5">
                {visibleSocials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={social.label}
                      className="grid size-10 place-items-center rounded-xl border border-line bg-white/[0.03] text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-soft/40 hover:text-ink"
                    >
                      <SocialIcon name={social.icon} className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Nawigacja */}
          <nav aria-label="Nawigacja w stopce">
            <h3 className="font-mono text-[11px] tracking-[0.18em] text-faint uppercase">
              Nawigacja
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors duration-200 hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Usługi */}
          <div>
            <h3 className="font-mono text-[11px] tracking-[0.18em] text-faint uppercase">Usługi</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {services.slice(0, 5).map((service) => (
                <li key={service.title}>
                  <a
                    href="#uslugi"
                    className="text-sm text-muted transition-colors duration-200 hover:text-ink"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h3 className="font-mono text-[11px] tracking-[0.18em] text-faint uppercase">Kontakt</h3>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="group flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-ink"
                >
                  <Mail className="size-4 shrink-0 text-faint transition-colors group-hover:text-accent-soft" />
                  <span className="break-all">{contact.email}</span>
                </a>
              </li>
              {contact.phone && (
                <li>
                  <a
                    href={`tel:${contact.phone.replace(/\s/g, '')}`}
                    className="group flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-ink"
                  >
                    <Phone className="size-4 shrink-0 text-faint transition-colors group-hover:text-accent-soft" />
                    {contact.phone}
                  </a>
                </li>
              )}
              <li className="flex items-center gap-2.5 text-sm text-muted">
                <MapPin className="size-4 shrink-0 text-faint" />
                {contact.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="section-divider my-10" />

        <div className="flex flex-col-reverse items-center justify-between gap-5 sm:flex-row">
          <p className="text-center text-xs text-faint sm:text-left">
            © {CURRENT_YEAR} {brand.name}
            {brand.suffix}. Wszelkie prawa zastrzeżone.
          </p>

          <a
            href="#start"
            className="group inline-flex items-center gap-2 text-xs text-muted transition-colors hover:text-ink"
          >
            Powrót na górę
            <span className="grid size-7 place-items-center rounded-full border border-line transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-accent-soft/40">
              <ArrowUp className="size-3.5" />
            </span>
          </a>
        </div>
      </Container>
    </footer>
  )
}
