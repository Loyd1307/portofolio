
import {
  Search,
  Lightbulb,
  RefreshCw,
  Users
} from "lucide-react";

import "../styles/Approach.scss";

const approaches = [
  {
    icon: Search,
    title: "Analyse et compréhension",
    description: "Définir les besoins et objectifs du projet pour proposer des solutions adaptées à l'utilisateur."
  },
  {
    icon: Lightbulb,
    title: "Méthode de travail",
    description: "Etre agile et organisé dans la gestion des tâches et des projets, en utilisant des outils de suivi et de collaboration."
  },
  {
    icon: RefreshCw,
    title: "Qualités dinstinctives",
    description: "Je suis curieux, pragmatique, dispose d'un bon esprit d'équipe et je suis résiliant, qualités que j'ai développé dans ma précèdente activitée de cuisinier"
  },
  {
    icon: Users,
    title: "Esprit d'équipe",
    description: "Fils de commerçant et ancien pratiquant de sports collectifs, j'ai pu développer ma communication et mon esprit d'équipe"
  }
];

const Approach = () => {
  return (
    <section className="approach section" id="approach">
      <div className="container">

        <div className="approach__header">
          <span className="eyebrow">05 — APPROCHE ET DIFFÉRENCIATION</span>

          <h2>
            Ma façon d'aborder
            <span> le développement web.</span>
          </h2>

          <p>
            Découvre ma manière de travailler, d'apprendre
            et d'aborder les défis techniques.
          </p>
        </div>

        <div className="approach__grid">
          {approaches.map(({ icon: Icon, title, description }, index) => (
            <article className="approach-card" key={title}>
              <div className="approach-card__top">
                <div className="approach-card__icon">
                  <Icon size={23} />
                </div>

                <span className="approach-card__number">
                  0{index + 1}
                </span>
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

export default Approach;
