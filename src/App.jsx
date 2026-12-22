import Navbar from './components/Navbar'
import Hero from './components/Hero'
import {
  About,
  Skills,
  Projects,
  Experience,
  Contact,
  Footer,
} from './components/Sections'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
