
import {
  Target,
  GraduationCap,
  Users,
  Rocket
} from "lucide-react";

import "../styles/Ambitions.scss";

const ambitions = [
  {
    icon: Target,
    title: "Mon objectif professionnel",
    description: "Accumuler une expérience solide dans le domaine du développement web."
  },
  {
    icon: GraduationCap,
    title: "Mon évolution",
    description: "Développer mes compétences techniques et soft skills pour devenir un développeur full-stack, complet et polyvalent."
  },
  {
    icon: Users,
    title: "L'environnement recherché",
    description: "Travailler dans un environnement collaboratif et stimulant, où je peux contribuer à des projets significatifs et relever de nouveaux défis."
  },
  {
    icon: Rocket,
    title: "Mes perspectives",
    description: "J'aimerais travailler dans le développement de jeux vidéo et pourquoi pas réaliser mes propres projets."
  }
];

const Ambitions = () => {
  return (
    <section className="ambitions section" id="ambitions">
      <div className="container">

        <div className="ambitions__intro">
          <span className="eyebrow">04 — MES AMBITIONS</span>
          <h2>Construire la suite de mon parcours.</h2>
          <p>
            Mes objectifs se centralisent surtout sur le gain de compétences pour devenir un développeur plus complet et aguerri, je suis à l'écoute et curieux.
          </p>
        </div>

        <div className="ambitions__grid">
          {ambitions.map(({ icon: Icon, title, description }) => (
            <article className="ambition-card" key={title}>
              <div className="ambition-card__icon">
                <Icon size={24} />
              </div>

              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Ambitions;
