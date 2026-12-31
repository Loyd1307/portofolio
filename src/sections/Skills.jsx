import { Code2, Server, Wrench } from 'lucide-react'
import SectionTitle from '../components/SectionTitle.jsx'
import { skillGroups } from '../data/skills.js'
import '../styles/Skills.scss'

const icons = [Code2, Server, Wrench]

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionTitle eyebrow="02 / COMPÉTENCES" title="Mes outils au quotidien." description="Les technologies et outils que j'utilise ou que j'ai étudiés au cours de ma formation et de mes projets." />
        <div className="skills__grid">
          {skillGroups.map((group, index) => {
            const Icon = icons[index]
            return (
              <article className="skill-card" key={group.title}>
                <span className="skill-card__icon"><Icon size={22} /></span>
                <h3>{group.title}</h3>
                <div className="skill-card__list">
                  {group.skills.map((skill) => (
                    <div className="skill-item" key={skill.name}>
                      <i className={skill.icon} aria-hidden="true"></i>
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </article>
            )
          })}
        </div>
        <p className="skills__note">Les niveaux de maîtrise varient selon les technologies : les projets présentés illustrent concrètement ma pratique.</p>
      </div>
    </section>
  )
}