import { Container } from "react-bootstrap";

export const Experience = () => (
  <section className="experience" id="experience">
    <Container>
      <div className="experience-content">
        <h2>Experience</h2>
        <p className="experience-intro">
          I build thoughtful, reliable web applications and collaborate across
          the full software development lifecycle.
        </p>

        <article className="experience-card">
          <div className="experience-heading">
            <div>
              <h3>Software Engineer Intern</h3>
              <p className="experience-company">Gamage Recruiters · Internship</p>
            </div>
            <div className="experience-meta">
              <span>September 2025 – March 2026</span>
              <span>Sri Lanka · </span>
            </div>
          </div>

          <p className="experience-summary">
            Contributed to user-focused web products, taking features from
            interface design through implementation and deployment. Worked
            closely with the team to deliver maintainable solutions and improve
            application reliability.
          </p>

          <h4>Selected contributions</h4>
          <ul className="experience-contributions">
            <li>
              Developed the WorkSync employee dashboard and connected its
              interface to backend services for up-to-date workforce data.
            </li>
            <li>
              Built core authentication and inquiry-management features for the
              Veritas International client portal, aligning frontend flows with
              backend APIs.
            </li>
            <li>
              Collaborated on responsive UI implementation, API integration,
              debugging, and quality improvements throughout the development
              cycle.
            </li>
          </ul>

          <div className="experience-toolkit">
            <h4>Technology</h4>
            <ul aria-label="Technologies used">
              <li>React</li>
              <li>JavaScript</li>
              <li>Node.js</li>
              <li>Express</li>
              <li>MongoDB</li>
              <li>REST APIs</li>
              <li>Git</li>
              <li>Figma</li>
            </ul>
          </div>
        </article>
      </div>
    </Container>
  </section>
);
