# Portfolio — Freelance Web Developer

Nowoczesne, jednostronicowe portfolio dla freelancera zajmującego się tworzeniem stron
internetowych i aplikacji webowych. Ciemny motyw, elektryczny fiolet jako kolor akcentowy,
delikatne animacje przy przewijaniu i pełna responsywność.

## Stack technologiczny

| Technologia    | Zastosowanie                      |
| -------------- | --------------------------------- |
| React 19       | Interfejs użytkownika             |
| TypeScript     | Bezpieczeństwo typów              |
| Tailwind CSS 4 | System stylów i design tokeny     |
| Motion         | Animacje i interakcje             |
| Lucide React   | Ikonografia                       |
| Vite           | Środowisko developerskie i build  |

## Szybki start

Wymagany [Node.js](https://nodejs.org/) w wersji 20 lub nowszej.

```bash
# 1. Instalacja zależności
npm install

# 2. Uruchomienie serwera developerskiego
npm run dev
```

Aplikacja będzie dostępna pod adresem wypisanym w konsoli (domyślnie **http://localhost:5173**).

### Pozostałe skrypty

```bash
npm run build     # produkcyjny build do katalogu dist/
npm run preview   # lokalny podgląd zbudowanej wersji
npm run lint      # analiza statyczna kodu
```

## Co należy uzupełnić

### 1. Dane strony — `src/config/site.ts`

To **jedyne miejsce**, w którym edytujesz treści strony. Znajdziesz tam:

- `brand` — nazwa marki, dopisek, Twoje imię/pseudonim,
- `contact` — e-mail, telefon, lokalizacja, endpoint formularza,
- `socials` — linki do mediów społecznościowych (pusty `href` ukrywa dany link),
- `navLinks` — pozycje w nawigacji,
- `hero` — nagłówek i opis w sekcji startowej,
- `services` — karty usług,
- `techStack` — technologie,
- `processSteps` — etapy współpracy,
- `projects` — realizacje (obecnie projekty koncepcyjne),
- `testimonials` — opinie klientów (na razie pusta tablica),
- `aboutValues` — filary Twojego podejścia do pracy,
- `contactForm` — listy „Rodzaj projektu" i „Budżet".

### 2. Meta tagi SEO — `index.html`

Zaktualizuj `<title>`, `description`, adresy Open Graph, `canonical` oraz dane w
`application/ld+json`, aby odpowiadały Twojej domenie i marce.

### 3. Realizacje

Projekty w konfiguracji są **koncepcyjne** i oznaczone plakietką „Koncepcja".
Aby dodać prawdziwą realizację, ustaw:

```ts
{
  id: 'moj-projekt',
  name: 'Nazwa projektu',
  summary: 'Krótki opis na karcie.',
  details: 'Dłuższy opis w szczegółach projektu.',
  tags: ['React', 'Node.js'],
  mockup: 'saas', // 'saas' | 'shop' | 'agency' | 'dashboard' | 'landing' | 'journal'
  concept: false, // brak plakietki "koncepcyjny"
  url: 'https://twojadomena.pl', // adres live
}
```

### 4. Opinie klientów

Sekcja opinii jest gotowa, ale celowo pusta — nie zawiera wymyślonych treści.
Po uzyskaniu zgody klienta dopisz pozycję do tablicy `testimonials`, a opinie
pojawią się automatycznie w miejsce neutralnego komunikatu.

### 5. Formularz kontaktowy

Formularz **nie udaje wysyłki**. Działa w dwóch trybach:

- **Bez konfiguracji** — po wysłaniu pokazuje komunikat, że nic nie zostało przesłane,
  i proponuje wysłanie wiadomości e-mailem (z automatycznie wypełnioną treścią).
- **Po skonfigurowaniu** — wysyła dane metodą `POST` (JSON) na podany adres.

Aby włączyć wysyłkę, skopiuj `.env.example` jako `.env` i ustaw adres endpointu:

```bash
cp .env.example .env
```

```dotenv
VITE_CONTACT_ENDPOINT=https://formspree.io/f/xxxxxxxx
```

Pasujące usługi: [Formspree](https://formspree.io/), [Web3Forms](https://web3forms.com/)
lub własne API. Adres można też wpisać bezpośrednio w `contact.endpoint`
w pliku `src/config/site.ts`.

### 6. Favicon

Plik `public/favicon.svg` zawiera prosty znak marki. Możesz go podmienić na własny.

## Struktura projektu

```
src/
├─ config/
│  └─ site.ts                 # wszystkie treści i dane do edycji
├─ components/
│  ├─ layout/                 # Navbar, Footer, pasek postępu przewijania
│  ├─ sections/               # Hero, Usługi, Realizacje, O mnie, Technologie,
│  │                          # Proces, Opinie, Kontakt (+ modal projektu)
│  └─ ui/                     # Button, Container, Reveal, SectionHeading,
│                             # Aurora, ProjectMockup, ikony social media
├─ hooks/                     # useScrollSpy, useLockBodyScroll
├─ lib/
│  └─ utils.ts                # helper cn()
├─ App.tsx                    # kompozycja sekcji
├─ index.css                  # design tokeny Tailwind + style bazowe
└─ main.tsx                    # punkt wejścia
```

## Design

- **Tło:** `#08090D`
- **Akcent:** elektryczny fiolet `#7C5CFF` → niebieski `#4D8DFF`
- **Typografia:** Sora (nagłówki), Inter (tekst), JetBrains Mono (akcenty)
- **Efekty:** subtelne gradienty, poświaty, siatka, ziarno, animacje wejścia

Kolory i typografię zmienisz w bloku `@theme` w pliku `src/index.css`.

## Dostępność i wydajność

- Semantyczny HTML (`header`, `nav`, `main`, `section`, `article`, `footer`).
- Obsługa nawigacji klawiaturą, widoczny focus, link „Przejdź do treści".
- `aria-*` w formularzu, modalu oraz menu mobilnym.
- Wsparcie dla `prefers-reduced-motion` — animacje są wyłączane.
- Zero zewnętrznych obrazów rastrowych — podglądy realizacji to lekkie mockupy CSS.

## Wdrożenie

Po `npm run build` zawartość katalogu `dist/` wgraj na dowolny hosting statyczny
(Vercel, Netlify, Cloudflare Pages, GitHub Pages) lub własny serwer WWW.
Pamiętaj, że aplikacja jest jednostronicowa (SPA) — dla własnego serwera ustaw
przekierowanie wszystkich ścieżek na `index.html`.
