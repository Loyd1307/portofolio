import { ArrowUpRight, Mail, Github, Linkedin } from 'lucide-react'
import SectionTitle from '../components/SectionTitle.jsx'
import '../styles/Contact.scss'

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionTitle eyebrow="06 / CONTACT" title="Et si on échangeait ?" description="Vous avez un projet, une opportunité ou souhaitez simplement discuter ? Je serai ravi d'échanger avec vous." />
        <div className="contact-card">
          <div>
            <span className="eyebrow">DISCUTONS ENSEMBLE</span>
            <h3>Une opportunité à partager ?</h3>
            <p>Je suis ouvert aux échanges autour du développement web et aux opportunités professionnelles.</p>
          </div>
          <a className="button button--primary" href="mailto:Jason.RUOTOLO@example.com">M'envoyer un e-mail <ArrowUpRight size={18} /></a>
        </div>
        <div className="contact__links">
          <a href="mailto:Jason.RUOTOLO@example.com"><Mail size={18} /> Jason.RUOTOLO@example.com</a>
          <a href="https://github.com/Loyd1307" target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
        </div>
      </div>
    </section>
  )
}