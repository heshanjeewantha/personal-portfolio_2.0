import { ArrowUpRight } from "react-bootstrap-icons";

export const CertificateCard = ({ title, issuer, issued, credential, skills, link }) => {
  return (
    <article className="certificate-card">
      <div className="certificate-card-top">
        <span className="certificate-mark" aria-hidden="true">✓</span>
        <span className="certificate-issued">{issued || "Professional development"}</span>
      </div>
      <div className="certificate-card-content">
        <p className="certificate-issuer">{issuer}</p>
        <h3>{title}</h3>
        {credential && <p className="certificate-credential">Credential ID: {credential}</p>}
        {skills && (
          <ul className="certificate-skills" aria-label={`${title} skills`}>
            {skills.split(/[·,]/).map((skill) => skill.trim()).filter(Boolean).map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        )}
        <a href={link} target="_blank" rel="noopener noreferrer" className="certificate-link">
          Verify certificate <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </article>
  );
};
