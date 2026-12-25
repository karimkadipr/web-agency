import { isGalleryOnline } from '../../data/gallerySites'
import { Contact } from './Contact'
import { Examples } from './Examples'
import { Faq } from './Faq'
import { Footer } from './Footer'
import { Hero } from './Hero'
import { Nav } from './Nav'
import { Packages } from './Packages'
import { Process } from './Process'
import { Products } from './Products'
import { Services } from './Services'
import { Support } from './Support'
import { Why } from './Why'
import { Work } from './Work'

// The agency's home page. It answers a visitor's questions in order: what is it, why you, show me,
// what can I get, how does it go, what happens after, how much, and what if.
// The concept projects only fill in until the gallery's sites can be opened.
// Bold colour: an orange hero block, candy colours, heavy grotesk and hard shadows
// (Locomotive, Contra, COLLINS on Mobbin).
export default function BoldPage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Why />
        <Products />
        {!isGalleryOnline() && <Work />}
        <Examples />
        <Services />
        <Process />
        <Support />
        <Packages />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
