import { useState } from 'react'
import { Menu, X, Code2 } from 'lucide-react'
import '../styles/Header.scss'

const links = [
  ['À propos', '#about'],
  ['Compétences', '#skills'],
  ['Projets', '#projects'],
  ['Ambitions', '#ambitions'],
  ['Approche', '#approach'],
  ['Contact', '#contact']
 
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="container header__inner">
        <a className="brand" href="#home" aria-label="Mon portfolio - Accueil">
          <span className="brand__icon"><Code2 size={19} /></span>
          <span>Mon portfolio<span className="brand__dot">.</span></span>
        </a>

        <button
          className="header__toggle"
          type="button"
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={`nav ${menuOpen ? 'nav--open' : ''}`} aria-label="Navigation principale">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav__cta" href="#contact" onClick={() => setMenuOpen(false)}>Me contacter <span>↗</span></a>
        </nav>
      </div>
    </header>
  )
}