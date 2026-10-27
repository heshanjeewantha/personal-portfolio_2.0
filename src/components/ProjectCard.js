import { ArrowUpRight } from "react-bootstrap-icons";

export const ProjectCard = ({ title, description, imgUrl, date, skills }) => {
  return (
    <article className="project-card">
      <div className="project-card-image">
        <img src={imgUrl} alt={`${title} project preview`} />
        <span className="project-card-open" aria-hidden="true">
          <ArrowUpRight />
        </span>
      </div>
      <div className="project-card-content">
        <div className="project-card-heading">
          <h3>{title.trim()}</h3>
          <span>{date}</span>
        </div>
        <p>{description}</p>
        <ul className="project-card-skills" aria-label={`${title} technologies`}>
          {skills.split(/[·,]/).map((skill) => skill.trim()).filter(Boolean).map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
    </article>
  );
};
