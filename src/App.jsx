import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Skills from './sections/Skills.jsx'
import Projects from './sections/Projects.jsx'
import Ambitions from './sections/Ambitions'
import Approach from './sections/Approach'
import Contact from './sections/Contact.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Ambitions />
        <Approach />
        <Contact />
      </main>
      <Footer />
    </>
  )
}