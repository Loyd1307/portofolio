import { ArrowUpRight, Github, Layers3 } from 'lucide-react'
import '../styles/ProjectCard.scss'

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className={`project-card__visual project-card__visual--${project.number}`}>
        <div className="project-card__browser">
          <div className="browser-dots"><i /><i /><i /></div>
          <img 
            src={project.image}
            alt={`Aperçu du projet ${project.name}`} 
            className="project-card__image"
          />
        </div>
      </div>

      <div className="project-card__body">
        <span className="project-card__category">{project.category}</span>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <h4>Objectifs :</h4>
        <ul className="project-card__details">
          {(project.objectives ?? []).map((objective) => (
            <li key={objective}>{objective}</li>
          ))}
        </ul>
        <h4>Compétences acquises :</h4>
        <ul className="project-card__details">
          {(project.skills ?? []).map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
        <h4>Résultats :</h4>
        <p>{project.result}</p>
        <h4>Améliorations envisagées :</h4>
        <ul className="project-card__details">
          {(project.ameliorations ?? []).map((amelioration) => (
            <li key={amelioration}>{amelioration}</li>
          ))}
        </ul>
        <div className="tag-list">
          {project.technologies.map((tech) => (
            <span className="tag" key={tech.name}>
              <i className={tech.icon} aria-hidden="true"></i>
              {tech.name}
            </span>
          ))}
        </div>
        <div className="project-card__links">
          <a href={project.github} target="_blank" rel="noreferrer"><Github size={17} /> Code source <ArrowUpRight size={15} /></a>
          {project.demo ? (
            <a href={project.demo} target="_blank" rel="noreferrer">Voir le site <ArrowUpRight size={15} /></a>
          ) : (
            <span className="project-card__pending">Démo à ajouter</span>
          )}
        </div>
      </div>
    </article>
  )
}