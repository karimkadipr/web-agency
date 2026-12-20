import { Contact } from './Contact'
import { Footer } from './Footer'
import { Hero } from './Hero'
import { Nav } from './Nav'
import { Packages } from './Packages'
import { Process } from './Process'
import { Services } from './Services'
import { Work } from './Work'

// Variant 3. Bold colour: an orange hero block, candy colours, heavy grotesk and hard shadows
// (Locomotive, Contra, COLLINS on Mobbin).
export default function BoldPage() {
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
