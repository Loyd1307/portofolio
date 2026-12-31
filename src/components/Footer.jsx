import { Github, Linkedin, ArrowUp } from 'lucide-react'
import '../styles/Footer.scss'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>© {new Date().getFullYear()} — Jason RUOTOLO</span>
        <span>Conçu & développé avec React</span>
        <div className="footer__links">
          <a href="https://github.com/Loyd1307" aria-label="GitHub"><Github size={18} /></a>
          <a href="#home" aria-label="Retour en haut"><ArrowUp size={18} /></a>
        </div>
      </div>
    </footer>
  )
}