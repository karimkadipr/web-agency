import { Contact } from './Contact'
import { Footer } from './Footer'
import { Hero } from './Hero'
import { Nav } from './Nav'
import { Packages } from './Packages'
import { Process } from './Process'
import { Services } from './Services'
import { Work } from './Work'

// Variant 2. Dark studio: near-black, a red disc, grotesk headlines and mono labels
// (metic., Save.design, Shade, Cosmos, Runway on Mobbin).
export default function StudioPage() {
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
