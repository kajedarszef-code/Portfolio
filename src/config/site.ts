/**
 * ============================================================================
 *  KONFIGURACJA STRONY — JEDNO MIEJSCE DO EDYCJI
 * ============================================================================
 *  Wszystkie dane, które musisz później uzupełnić (nazwa marki, e-mail, linki,
 *  realizacje, technologie itd.) znajdują się w tym pliku.
 *  Wystarczy zmienić wartości poniżej — reszta strony zaktualizuje się sama.
 *
 *  Pamiętaj też o aktualizacji meta tagów SEO w pliku `index.html`.
 * ============================================================================
 */

import {
  AppWindow,
  Atom,
  Braces,
  Code,
  CodeXml,
  Database,
  FileCode,
  GitBranch,
  Hexagon,
  Layers,
  Leaf,
  MessagesSquare,
  MonitorSmartphone,
  Palette,
  PenTool,
  Rocket,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Wrench,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

/* -------------------------------------------------------------------------- */
/*  1. MARKA I PODSTAWOWE INFORMACJE                                          */
/* -------------------------------------------------------------------------- */

export const brand = {
  /** Krótka nazwa marki widoczna w navbarze i stopce. */
  name: 'LUMEN',
  /** Dopisek obok nazwy (np. "Studio", "dev", ".pl"). Możesz zostawić pusty ''. */
  suffix: 'Studio',
  /** Twoje imię / pseudonim używane w treściach (np. w sekcji "O mnie"). */
  owner: 'Twoje Imię',
  /** Podpis w stopce. */
  tagline: 'Projektowanie i wdrażanie stron internetowych oraz aplikacji webowych.',
}

/** Dane kontaktowe — UZUPEŁNIJ SWOIMI. */
export const contact = {
  email: 'kontakt@twojadomena.pl',
  /** Możesz zostawić pusty string '', jeśli nie chcesz pokazywać telefonu. */
  phone: '+48 000 000 000',
  location: 'Polska · praca zdalna',
  /**
   * Adres endpointu, na który formularz wyśle dane metodą POST (JSON).
   * Przykłady: Formspree ("https://formspree.io/f/xxxx"), własne API, Web3Forms itp.
   * Jeśli zostawisz pusty — formularz NIE będzie udawał wysyłki: pokaże komunikat
   * o braku konfiguracji i zaproponuje wysłanie wiadomości e-mailem.
   * Możesz też ustawić to przez zmienną środowiskową VITE_CONTACT_ENDPOINT w pliku .env
   */
  endpoint: (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) ?? '',
}

/** Linki do mediów społecznościowych.
 *  Aby ukryć dany link, wpisz w `href` pusty string ''.
 *  Podmień adresy na swoje profile, aby linki prowadziły do właściwych miejsc. */
export type SocialIconName = 'github' | 'linkedin' | 'x' | 'dribbble'

export const socials: { label: string; href: string; icon: SocialIconName }[] = [
  { label: 'GitHub', href: 'https://github.com', icon: 'github' },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
  { label: 'X', href: 'https://x.com', icon: 'x' },
  { label: 'Dribbble', href: 'https://dribbble.com', icon: 'dribbble' },
]

/* -------------------------------------------------------------------------- */
/*  2. NAWIGACJA                                                              */
/* -------------------------------------------------------------------------- */

export const navLinks = [
  { label: 'Start', href: '#start' },
  { label: 'Usługi', href: '#uslugi' },
  { label: 'Realizacje', href: '#realizacje' },
  { label: 'O mnie', href: '#o-mnie' },
  { label: 'Kontakt', href: '#kontakt' },
] as const

/* -------------------------------------------------------------------------- */
/*  3. HERO                                                                   */
/* -------------------------------------------------------------------------- */

export const hero = {
  availability: 'Dostępny do nowych projektów',
  title: 'Tworzę strony internetowe, które zamieniają pomysły w realne biznesy.',
  subtitle:
    'Projektuję i wdrażam nowoczesne strony internetowe oraz aplikacje webowe, które pomagają firmom rozwijać się w sieci.',
  primaryCta: { label: 'Zobacz realizacje', href: '#realizacje' },
  secondaryCta: { label: 'Rozpocznij projekt', href: '#kontakt' },
}

/* -------------------------------------------------------------------------- */
/*  4. USŁUGI                                                                 */
/* -------------------------------------------------------------------------- */

export type Service = {
  icon: LucideIcon
  title: string
  description: string
  points: string[]
}

export const services: Service[] = [
  {
    icon: MonitorSmartphone,
    title: 'Strony internetowe',
    description:
      'Kompleksowe, wielosekcyjne strony firmowe, które budują wizerunek i jasno komunikują wartość Twojej oferty.',
    points: ['Architektura informacji', 'Projekt UI/UX', 'Optymalizacja SEO'],
  },
  {
    icon: Rocket,
    title: 'Landing page',
    description:
      'Jednostronicowe witryny nastawione na jeden cel: konwersję. Idealne pod kampanie, premiery produktów i usługi.',
    points: ['Struktura pod konwersję', 'Copywriting wsparcia', 'Analityka zdarzeń'],
  },
  {
    icon: ShoppingBag,
    title: 'Sklepy internetowe',
    description:
      'Sprzedażowe platformy e-commerce z przejrzystym procesem zakupu, płatnościami i integracjami magazynowymi.',
    points: ['Koszyk i płatności', 'Zarządzanie produktami', 'Integracje z kurierami'],
  },
  {
    icon: AppWindow,
    title: 'Aplikacje webowe',
    description:
      'Dedykowane narzędzia i panele, które automatyzują pracę, porządkują dane i skalują się razem z Twoim biznesem.',
    points: ['Panel administracyjny', 'Role i uprawnienia', 'Integracje API'],
  },
  {
    icon: Database,
    title: 'Bazy danych i backend',
    description:
      'Solidne fundamenty aplikacji: modele danych, bezpieczne API i wydajne zapytania, gotowe na wzrost ruchu.',
    points: ['Projekt bazy danych', 'REST / GraphQL API', 'Bezpieczeństwo i kopie'],
  },
  {
    icon: Wrench,
    title: 'Modernizacja istniejących stron',
    description:
      'Odmłodzenie obecnej witryny: nowy, responsywny wygląd i szybsze działanie bez utraty pozycji w wyszukiwarce.',
    points: ['Audyt wydajności', 'Nowy layout', 'Migracja treści'],
  },
]

/* -------------------------------------------------------------------------- */
/*  5. TECHNOLOGIE                                                           */
/* -------------------------------------------------------------------------- */

export type Tech = {
  name: string
  icon: LucideIcon
  category: string
}

export const techStack: Tech[] = [
  { name: 'HTML', icon: CodeXml, category: 'Struktura' },
  { name: 'CSS', icon: Palette, category: 'Styl' },
  { name: 'JavaScript', icon: Braces, category: 'Logika' },
  { name: 'TypeScript', icon: FileCode, category: 'Typowanie' },
  { name: 'React', icon: Atom, category: 'Frontend' },
  { name: 'Node.js', icon: Hexagon, category: 'Backend' },
  { name: 'PostgreSQL', icon: Database, category: 'Relacyjna baza' },
  { name: 'MongoDB', icon: Leaf, category: 'Dokumentowa baza' },
  { name: 'Git', icon: GitBranch, category: 'Wersjonowanie' },
]

/* -------------------------------------------------------------------------- */
/*  6. PROCES WSPÓŁPRACY                                                      */
/* -------------------------------------------------------------------------- */

export type ProcessStep = {
  icon: LucideIcon
  title: string
  description: string
}

export const processSteps: ProcessStep[] = [
  {
    icon: MessagesSquare,
    title: 'Rozmowa i analiza potrzeb',
    description:
      'Poznaję Twój cel, grupę odbiorców i specyfikę branży. Wspólnie ustalamy zakres projektu i kryteria sukcesu.',
  },
  {
    icon: PenTool,
    title: 'Projektowanie i ustalenie wyglądu',
    description:
      'Przygotowuję układ i wizualny kierunek strony. Ustalamy wygląd oraz doświadczenie użytkownika przed startem prac.',
  },
  {
    icon: Code,
    title: 'Programowanie i wdrożenie',
    description:
      'Buduję stronę w nowoczesnych technologiach, dbając o wydajność, bezpieczeństwo i poprawne działanie na urządzeniach.',
  },
  {
    icon: ShieldCheck,
    title: 'Testowanie i przekazanie gotowej strony',
    description:
      'Sprawdzam działanie na różnych urządzeniach i przeglądarkach, optymalizuję, publikuję i przekazuję gotowy projekt.',
  },
]

/* -------------------------------------------------------------------------- */
/*  7. REALIZACJE (PROJEKTY KONCEPCYJNE)                                     */
/* -------------------------------------------------------------------------- */
/**
 * Poniżej znajdują się DEMONSTRACYJNE projekty koncepcyjne.
 * Są oznaczone plakietką "Projekt koncepcyjny" — podmień je na własne realizacje.
 * Aby dodać prawdziwą realizację: ustaw `concept: false` i wpisz adres w `url`.
 * Układ podglądu (mockup) wybierasz przez pole `mockup`.
 */
export type MockupVariant = 'saas' | 'shop' | 'agency' | 'dashboard' | 'landing' | 'journal'

export type Project = {
  id: string
  name: string
  /** Krótki opis na karcie. */
  summary: string
  /** Dłuższy opis widoczny w szczegółach projektu. */
  details: string
  /** Wykorzystane technologie. */
  tags: string[]
  mockup: MockupVariant
  /** true = projekt koncepcyjny (demonstracyjny), false = prawdziwa realizacja. */
  concept: boolean
  /** Adres live (opcjonalny). Dla wersji koncepcyjnych zostaw ''. */
  url: string
}

export const projects: Project[] = [
  {
    id: 'nova-analytics',
    name: 'Nova Analytics',
    summary: 'Panel analityczny SaaS z dynamicznymi wykresami i raportami.',
    details:
      'Koncepcja aplikacji webowej typu SaaS do monitorowania kluczowych wskaźników w czasie rzeczywistym. Projekt zakłada czytelny dashboard, filtry okresów oraz eksport raportów do plików.',
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    mockup: 'dashboard',
    concept: true,
    url: '',
  },
  {
    id: 'atlas-store',
    name: 'Atlas Store',
    summary: 'Sklep internetowy z produktami premium i płynnym procesem zakupu.',
    details:
      'Koncepcja e-commerce dla marki oferującej produkty premium. Nacisk na estetyczną prezentację produktów, szybki koszyk oraz przejrzysty checkout na urządzeniach mobilnych.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    mockup: 'shop',
    concept: true,
    url: '',
  },
  {
    id: 'weave-studio',
    name: 'Weave Studio',
    summary: 'Strona agencji kreatywnej z nastawieniem na portfolio i wizerunek.',
    details:
      'Koncepcja witryny studia kreatywnego. Duża typografia, mocne sekcje realizacji i animacje przy przewijaniu budują wrażenie premium jeszcze przed przeczytaniem oferty.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    mockup: 'agency',
    concept: true,
    url: '',
  },
  {
    id: 'pulse-app',
    name: 'Pulse',
    summary: 'Aplikacja webowa do zarządzania zadaniami i pracą zespołu.',
    details:
      'Koncepcja narzędzia produktowego do organizacji pracy zespołu: tablice zadań, priorytety, terminy i widoki zespołowe. Interfejs zoptymalizowany pod codzienną, szybką pracę.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'REST API'],
    mockup: 'saas',
    concept: true,
    url: '',
  },
  {
    id: 'verdant-landing',
    name: 'Verdant',
    summary: 'Landing page dla usługi ekologicznej, skupiony na konwersji.',
    details:
      'Koncepcja strony docelowej dla firmy z branży ekologicznej. Klarowna struktura sekcji prowadzi odwiedzającego od problemu, przez rozwiązanie, aż do zapisu na kontakt.',
    tags: ['React', 'Tailwind CSS', 'Motion'],
    mockup: 'landing',
    concept: true,
    url: '',
  },
  {
    id: 'folio-journal',
    name: 'Folio Journal',
    summary: 'Blog i magazyn internetowy z przejrzystym układem treści.',
    details:
      'Koncepcja serwisu redakcyjnego z kategoriami, wyróżnionymi artykułami i czytelnym układem treści. Projekt podporządkowany czytelności i szybkości ładowania.',
    tags: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
    mockup: 'journal',
    concept: true,
    url: '',
  },
]

/* -------------------------------------------------------------------------- */
/*  8. OPINIE                                                                 */
/* -------------------------------------------------------------------------- */
/**
 * Sekcja opinii jest przygotowana na przyszłe referencje.
 * Nie dodajemy tu fikcyjnych opinii ani nie przypisujemy ich prawdziwym osobom.
 * Gdy zdobędziesz zgodę klienta na publikację — uzupełnij poniższą tablicę,
 * a opinie pojawią się automatycznie w sekcji. Dopóki jest pusta,
 * sekcja pokazuje neutralny stan "miejsce na Twoją opinię".
 */
export type Testimonial = {
  quote: string
  author: string
  role: string
}

export const testimonials: Testimonial[] = []

/* -------------------------------------------------------------------------- */
/*  9. FORMULARZ KONTAKTOWY                                                   */
/* -------------------------------------------------------------------------- */

export const contactForm = {
  projectTypes: [
    'Strona internetowa',
    'Landing page',
    'Sklep internetowy',
    'Aplikacja webowa',
    'Modernizacja strony',
    'Inny / nie wiem jeszcze',
  ],
  budgets: [
    'do 3 000 zł',
    '3 000 – 8 000 zł',
    '8 000 – 15 000 zł',
    '15 000 zł +',
    'Do ustalenia',
  ],
}

/* -------------------------------------------------------------------------- */
/*  10. O MNIE — wartości i podejście                                         */
/* -------------------------------------------------------------------------- */
/**
 * Poniższe punkty opisują podejście do pracy (a nie doświadczenie czy liczby,
 * których nie podajemy, aby nie podawać nieprawdziwych informacji).
 */
export type AboutValue = {
  icon: LucideIcon
  title: string
  description: string
}

export const aboutValues: AboutValue[] = [
  {
    icon: Sparkles,
    title: 'Indywidualne podejście',
    description: 'Każdy projekt zaczynam od zrozumienia Twojej sytuacji i celów — bez gotowych szablonów.',
  },
  {
    icon: Layers,
    title: 'Dbałość o szczegóły',
    description: 'Dopracowuję typografię, odstępy i mikrointerakcje, bo detale decydują o wrażeniu premium.',
  },
  {
    icon: Code,
    title: 'Nowoczesne technologie',
    description: 'Pracuję na sprawdzonym stosie technologicznym, który jest szybki, bezpieczny i rozwojowy.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Pełna responsywność',
    description: 'Strona wygląda i działa dobrze na komputerze, laptopie, tablecie i smartfonie.',
  },
  {
    icon: ShieldCheck,
    title: 'Terminowość',
    description: 'Ustalamy harmonogram i trzymam się go. Na bieżąco informuję o postępach prac.',
  },
  {
    icon: Server,
    title: 'Nastawienie na biznes',
    description: 'Projektuję nie tylko ładnie, ale przede wszystkim tak, aby wspierał Twoje cele biznesowe.',
  },
]
