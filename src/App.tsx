import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { About } from '@/components/sections/About'
import { Contact } from '@/components/sections/Contact'
import { Hero } from '@/components/sections/Hero'
import { Portfolio } from '@/components/sections/Portfolio'
import { Process } from '@/components/sections/Process'
import { Services } from '@/components/sections/Services'
import { TechStack } from '@/components/sections/TechStack'
import { Testimonials } from '@/components/sections/Testimonials'
import { Container } from '@/components/ui/Container'

/** Delikatne przejście między sekcjami. */
function Divider() {
  return (
    <Container>
      <div className="section-divider" />
    </Container>
  )
}

export default function App() {
  return (
    <div className="noise relative min-h-screen bg-base">
      <a
        href="#start"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Przejdź do treści
      </a>

      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <Divider />
        <Services />
        <Divider />
        <Portfolio />
        <Divider />
        <About />
        <Divider />
        <TechStack />
        <Divider />
        <Process />
        <Divider />
        <Testimonials />
        <Divider />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
