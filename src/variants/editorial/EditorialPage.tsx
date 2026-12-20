import { Contact } from './Contact'
import { Footer } from './Footer'
import { Hero } from './Hero'
import { Nav } from './Nav'
import { Packages } from './Packages'
import { Process } from './Process'
import { Services } from './Services'
import { Work } from './Work'

// Variant 1. Light paper, thin serif headlines, a gallery of work (Lovart, Instrument, Locomotive).
export default function EditorialPage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Process />
        <Services />
        <Packages />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
