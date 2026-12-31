import SectionTitle from '../components/SectionTitle.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { projects } from '../data/projects.js'
import '../styles/Projects.scss'

export default function Projects() {
  return (
    <section className="section section--soft" id="projects">
      <div className="container">
        <SectionTitle eyebrow="03 / PROJETS" title="Du concret, pas seulement des lignes de code." description="Voici deux projets qui illustrent mon apprentissage et ma capacité à concevoir des applications web." />
        <div className="projects__grid">
          {projects.map((project) => <ProjectCard project={project} key={project.number} />)}
        </div>
      </div>
    </section>
  )
}