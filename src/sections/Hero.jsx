import { ArrowDown, ArrowUpRight, Download, Github, Linkedin } from 'lucide-react'
import '../styles/Hero.scss'
import 'devicon/devicon.min.css'

export default function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__intro">Bonjour, je suis</p>
          <h1>Jason<br /><span>RUOTOLO</span></h1>
          <h2>Développeur web <span>junior</span></h2>
          <p className="hero__description">
            Je conçois et développe des interfaces web modernes, accessibles et fonctionnelles.
            Découvrez mon parcours, mes compétences et les projets sur lesquels j'ai travaillé.
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="#projects">Découvrir mes projets <ArrowUpRight size={18} /></a>
          </div>
          <div className="hero__socials">
            <span>Retrouvez-moi</span>
            <a href="https://github.com/Loyd1307" aria-label="GitHub"><Github size={19} /></a>
          </div>
        </div>

        <div className="hero__visual" aria-label="Illustration abstraite de code">
          <div className="hero__glow" />
          <div className="code-card">
            <div className="code-card__top"><span /><span /><span /><small>developer.js</small></div>
            <pre><code><span className="code-purple">const</span> developer = {'{'}{ '\n' }
              name: <span className="code-green">'Jason RUOTOLO'</span>,{ '\n' }
              role: <span className="code-green">'Web developer'</span>,{ '\n' }
              skills: [{ '\n' }
            <span className="code-green">'React'</span>,{ '\n' }
            <span className="code-green">'JavaScript'</span>,{ '\n' }
            <span className="code-green">'Sass'</span>{ '\n' }
            ],{ '\n' }
            motivated: <span className="code-orange">true</span>{ '\n' }
            {'}'}</code></pre>
            <div className="code-card__status"><span /> Ready to build something great</div>
          </div>
          <div className="floating-chip floating-chip--one">
            <i className="devicon-react-original colored"></i>
          </div>
          <div className="floating-chip floating-chip--two">
            <i className="devicon-javascript-plain colored"></i>
          </div>
          <a href="#contact" className="hero__scroll"><ArrowDown size={16} /> Faites défiler</a>
        </div>
      </div>
    </section>
  )
}