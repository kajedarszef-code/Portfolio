import { AlertCircle, CheckCircle2, ChevronDown, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { contact, contactForm, socials } from '@/config/site'
import { SocialIcon } from '@/components/ui/BrandIcons'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { cn } from '@/lib/utils'

type Status = 'idle' | 'sending' | 'success' | 'error' | 'not-configured'

type FormValues = {
  name: string
  email: string
  projectType: string
  budget: string
  message: string
}

const initialValues: FormValues = {
  name: '',
  email: '',
  projectType: '',
  budget: '',
  message: '',
}

const inputClasses =
  'w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-sm text-ink transition-colors duration-200 placeholder:text-faint hover:border-line-strong focus:border-accent-soft/60 focus:bg-white/[0.05] focus:outline-none'

function buildMailtoLink(values: FormValues): string {
  const subject = `Zapytanie o projekt${values.projectType ? `: ${values.projectType}` : ''}`
  const body = [
    `Imię: ${values.name}`,
    `E-mail: ${values.email}`,
    `Rodzaj projektu: ${values.projectType || '—'}`,
    `Budżet: ${values.budget || '—'}`,
    '',
    'Opis projektu:',
    values.message,
  ].join('\n')

  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [mailtoFallback, setMailtoFallback] = useState('')

  const endpoint = contact.endpoint.trim()
  const visibleSocials = socials.filter((social) => social.href.trim() !== '')

  const update = (key: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
    if (status !== 'idle' && status !== 'sending') setStatus('idle')
  }

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {}
    if (values.name.trim().length < 2) nextErrors.name = 'Podaj swoje imię.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
      nextErrors.email = 'Podaj poprawny adres e-mail.'
    if (!values.projectType) nextErrors.projectType = 'Wybierz rodzaj projektu.'
    if (values.message.trim().length < 10)
      nextErrors.message = 'Opisz projekt w co najmniej 10 znakach.'

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'sending') return
    if (!validate()) return

    // Brak skonfigurowanego endpointu — NIE udajemy wysyłki.
    if (!endpoint) {
      setMailtoFallback(buildMailtoLink(values))
      setStatus('not-configured')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })

      if (!response.ok) throw new Error(`HTTP ${response.status}`)

      setStatus('success')
      setValues(initialValues)
    } catch {
      setMailtoFallback(buildMailtoLink(values))
      setStatus('error')
    }
  }

  return (
    <Section id="kontakt" labelledBy="kontakt-title" className="overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top,#7c5cff1f,transparent_65%)]"
      />

      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          {/* Formularz */}
          <div>
            <Reveal>
              <h2
                id="kontakt-title"
                className="max-w-xl text-[clamp(1.9rem,4.6vw,3.25rem)] leading-[1.08]"
              >
                Masz pomysł? <span className="text-gradient">Zbudujmy coś razem.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 max-w-lg text-base text-muted">
                Opisz krótko swój projekt. Odpowiem z propozycją zakresu, terminu i kolejnych kroków.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <form onSubmit={handleSubmit} noValidate className="mt-9 flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Imię */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-sm font-medium text-ink">
                      Imię
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Jan Kowalski"
                      value={values.name}
                      onChange={(e) => update('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      className={cn(inputClasses, errors.name && 'border-red-400/50')}
                    />
                    {errors.name && (
                      <p id="name-error" role="alert" className="text-xs text-red-300/90">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* E-mail */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-sm font-medium text-ink">
                      Adres e-mail
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="jan@firma.pl"
                      value={values.email}
                      onChange={(e) => update('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={cn(inputClasses, errors.email && 'border-red-400/50')}
                    />
                    {errors.email && (
                      <p id="email-error" role="alert" className="text-xs text-red-300/90">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Rodzaj projektu */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="projectType" className="text-sm font-medium text-ink">
                      Rodzaj projektu
                    </label>
                    <div className="relative">
                      <select
                        id="projectType"
                        name="projectType"
                        value={values.projectType}
                        onChange={(e) => update('projectType', e.target.value)}
                        aria-invalid={Boolean(errors.projectType)}
                        aria-describedby={errors.projectType ? 'projectType-error' : undefined}
                        className={cn(
                          inputClasses,
                          'appearance-none pr-10',
                          !values.projectType && 'text-faint',
                          errors.projectType && 'border-red-400/50',
                        )}
                      >
                        <option value="" disabled>
                          Wybierz z listy
                        </option>
                        {contactForm.projectTypes.map((type) => (
                          <option key={type} value={type} className="bg-surface text-ink">
                            {type}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-faint" />
                    </div>
                    {errors.projectType && (
                      <p id="projectType-error" role="alert" className="text-xs text-red-300/90">
                        {errors.projectType}
                      </p>
                    )}
                  </div>

                  {/* Budżet */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="budget" className="text-sm font-medium text-ink">
                      Budżet <span className="text-faint">(opcjonalnie)</span>
                    </label>
                    <div className="relative">
                      <select
                        id="budget"
                        name="budget"
                        value={values.budget}
                        onChange={(e) => update('budget', e.target.value)}
                        className={cn(
                          inputClasses,
                          'appearance-none pr-10',
                          !values.budget && 'text-faint',
                        )}
                      >
                        <option value="" disabled>
                          Wybierz z listy
                        </option>
                        {contactForm.budgets.map((budget) => (
                          <option key={budget} value={budget} className="bg-surface text-ink">
                            {budget}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-faint" />
                    </div>
                  </div>
                </div>

                {/* Opis projektu */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-sm font-medium text-ink">
                    Opis projektu
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Opowiedz o swoim pomyśle, celu projektu i oczekiwaniach..."
                    value={values.message}
                    onChange={(e) => update('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className={cn(inputClasses, 'resize-y', errors.message && 'border-red-400/50')}
                  />
                  {errors.message && (
                    <p id="message-error" role="alert" className="text-xs text-red-300/90">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={status === 'sending'}
                    className="w-full sm:w-auto"
                    trailing={
                      status === 'sending' ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <Send className="size-4" />
                      )
                    }
                  >
                    {status === 'sending' ? 'Wysyłanie...' : 'Wyślij wiadomość'}
                  </Button>
                  <p className="text-xs text-faint">
                    Wolisz e-mail?{' '}
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink"
                    >
                      {contact.email}
                    </a>
                  </p>
                </div>

                {/* Komunikaty stanu */}
                <div aria-live="polite">
                  {status === 'success' && (
                    <p className="flex items-start gap-2.5 rounded-xl border border-emerald-400/25 bg-emerald-400/10 p-3.5 text-sm text-emerald-100">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                      Dziękuję! Twoja wiadomość została wysłana. Odpowiem najszybciej, jak to możliwe.
                    </p>
                  )}

                  {status === 'error' && (
                    <div className="rounded-xl border border-red-400/25 bg-red-400/10 p-3.5 text-sm text-red-100">
                      <p className="flex items-start gap-2.5">
                        <AlertCircle className="mt-0.5 size-4 shrink-0" />
                        Nie udało się wysłać wiadomości. Spróbuj ponownie lub wyślij ją bezpośrednio
                        e-mailem.
                      </p>
                      <a
                        href={mailtoFallback}
                        className="mt-2 inline-block text-xs text-red-50 underline underline-offset-4"
                      >
                        Wyślij wiadomość e-mailem
                      </a>
                    </div>
                  )}

                  {status === 'not-configured' && (
                    <div className="rounded-xl border border-amber-400/25 bg-amber-400/10 p-3.5 text-sm text-amber-50">
                      <p className="flex items-start gap-2.5">
                        <AlertCircle className="mt-0.5 size-4 shrink-0" />
                        Formularz nie jest jeszcze podłączony do wysyłki, więc nic nie zostało
                        przesłane. Skonfiguruj adres endpointu w pliku{' '}
                        <code className="font-mono text-amber-100/90">src/config/site.ts</code> (pole{' '}
                        <code className="font-mono text-amber-100/90">contact.endpoint</code>), aby
                        włączyć wysyłkę.
                      </p>
                      <a
                        href={mailtoFallback}
                        className="mt-2 inline-block text-xs text-amber-50 underline underline-offset-4"
                      >
                        Wyślij tę wiadomość teraz e-mailem
                      </a>
                    </div>
                  )}
                </div>
              </form>
            </Reveal>
          </div>

          {/* Dane kontaktowe */}
          <Reveal delay={0.1}>
            <div className="card flex h-full flex-col gap-6 p-6 sm:p-7">
              <div>
                <h3 className="font-display text-lg font-semibold text-ink">Kontakt bezpośredni</h3>
                <p className="mt-1.5 text-sm text-muted">
                  Najszybciej odpowiadam na wiadomości e-mail.
                </p>
              </div>

              <ul className="flex flex-col gap-4">
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="group flex items-center gap-3.5 rounded-xl border border-line bg-white/[0.02] p-3.5 transition-colors hover:border-accent-soft/40 hover:bg-white/[0.05]"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-white/[0.03] text-accent-soft">
                      <Mail className="size-4.5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
                        E-mail
                      </span>
                      <span className="block truncate text-sm text-ink">{contact.email}</span>
                    </span>
                  </a>
                </li>

                {contact.phone && (
                  <li>
                    <a
                      href={`tel:${contact.phone.replace(/\s/g, '')}`}
                      className="group flex items-center gap-3.5 rounded-xl border border-line bg-white/[0.02] p-3.5 transition-colors hover:border-accent-soft/40 hover:bg-white/[0.05]"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-white/[0.03] text-accent-soft">
                        <Phone className="size-4.5" />
                      </span>
                      <span>
                        <span className="block font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
                          Telefon
                        </span>
                        <span className="block text-sm text-ink">{contact.phone}</span>
                      </span>
                    </a>
                  </li>
                )}

                <li className="flex items-center gap-3.5 rounded-xl border border-line bg-white/[0.02] p-3.5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-white/[0.03] text-accent-soft">
                    <MapPin className="size-4.5" />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
                      Lokalizacja
                    </span>
                    <span className="block text-sm text-ink">{contact.location}</span>
                  </span>
                </li>
              </ul>

              {visibleSocials.length > 0 && (
                <div className="mt-auto border-t border-line pt-6">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">
                    Znajdziesz mnie tutaj
                  </p>
                  <ul className="mt-3.5 flex flex-wrap gap-2.5">
                    {visibleSocials.map((social) => (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          aria-label={social.label}
                          className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3.5 py-2 text-xs text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-soft/40 hover:text-ink"
                        >
                          <SocialIcon name={social.icon} className="size-3.5" />
                          {social.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
