import { Code2, Target, Lightbulb } from 'lucide-react'
import SectionTitle from '../components/SectionTitle.jsx'
import '../styles/About.scss'

const points = [
  { icon: Code2, title: 'Développement', text: 'Créer des interfaces claires, réutilisables et adaptées aux besoins des utilisateurs.' },
  { icon: Lightbulb, title: 'Apprentissage', text: 'Progresser continuellement et approfondir les bonnes pratiques du développement web.' },
  { icon: Target, title: 'Objectif', text: 'Rejoindre une équipe pour contribuer à des projets concrets et gagner en expérience.' },
]

export default function About() {
  return (
    <section className="section section--soft" id="about">
      <div className="container">
        <SectionTitle eyebrow="01 / À PROPOS" title="Un peu plus sur moi." description="Mon parcours, ma motivation et ce qui m'anime dans le développement web." />
        <div className="about__grid">
          <div className="about__text">
            <p className="about__lead">Dans un premier temps cuisinier pendant plusieurs années, j'ai entrepris une reconversion vers le numérique pour mettre en pratique ma <strong>logique, créativité et résolution de problèmes.</strong></p>
            <p>Après une formation orientée développement web, je construis des applications en mettant en pratique les technologies frontend et backend étudiées. J'aime comprendre le fonctionnement d'une application dans son ensemble, de l'interface à la gestion des données.</p>
            <p>Aujourd'hui, je souhaite continuer à progresser au sein d'une équipe et participer à des projets utiles, tout en renforçant mon autonomie technique.</p>
          </div>
          <div className="about__points">
            {points.map(({ icon: Icon, title, text }) => (
              <article className="about-point" key={title}>
                <span className="about-point__icon"><Icon size={20} /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}