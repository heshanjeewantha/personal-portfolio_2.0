import { Container, Row, Col, Tab, Nav } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import { CertificateCard } from "./CertificateCard";
import projImg1 from "../assets/img/project-img11.png";
import projImg2 from "../assets/img/project-img2.png";
import projImg3 from "../assets/img/project-img.png";
import projImg5 from "../assets/img/project-img5.png";
import projImg8 from "../assets/img/project-img8.png";
import projImg6 from "../assets/img/Screenshot 2024-06-29 005013.png";
import projImg7 from "../assets/img/project-img7.png";
import projImg9 from "../assets/img/project-img9.png";
import projImg4 from "../assets/img/project-img4.png";
import projImg12 from "../assets/img/project-img10.jpg";
import pro9 from "../assets/img/pro9.jpg"
import pro10 from "../assets/img/pro10.png";
import pro11 from "../assets/img/pro11.jpg";
import pro12 from "../assets/img/pro12.jpg";
import pro13 from "../assets/img/pro13.png";
import pro15 from "../assets/img/pro15.jpeg";
import pro16 from "../assets/img/pro16.png";
import pro18 from "../assets/img/pro18.png";
import pro19 from "../assets/img/pro19.png";
import colorSharp2 from "../assets/img/color-sharp2.png";
import "animate.css";
import TrackVisibility from "react-on-screen";

export const Projects = () => {
  const projects = [
    {
      title: "Cricket Management System",
      description: "MERN Stack",
      imgUrl: projImg6,
      link: "https://github.com/heshanjeewantha/online-cricket-managment-system-MERNSTACK",
      date: "Year 2, Semester 2",
      skills: "React.js · MongoDB · Express.js · Node.js",
    },
   
    {
      title: "Note Express",
      description: "Task Management Application (Kotlin)",
      imgUrl: projImg2,
      link: "https://github.com/heshanjeewantha/NoteExpress-Androidapp",
      date: "May 2024",
      skills: "Kotlin · SQLite · Android Studio",
    },
    
    {
      title: "Battleship Blitz",
      description: "Kotlin",
      imgUrl: projImg3,
      link: "https://github.com/heshanjeewantha/ship-game-kotlin",
      date: "Year 2, Semester 2",
      skills: "Kotlin · Android Studio · Game Development",
    },
    {
      title: "ChannelFast",
      description: "Java MVC · MySQL · Apache Tomcat · HTML5",
      imgUrl: projImg5,
      link: "https://github.com/heshanjeewantha/channelfast--java",
      date: "Year 2, Semester 1",
      skills: "Java MVC · MySQL · Apache Tomcat · HTML5",
    },
    {
      title: "waste management",
      description: "react.js,node js,express js,MongoDB",
      imgUrl: projImg8,
      link: "https://github.com/heshanjeewantha/csse-update",
      date: "Year 3, Semester 1",
      skills:  "react.js .expressjs .MongoDB",
    },
    {
      title: "free e learning  App",
      description: "flutter,node.js,mongodb",
      imgUrl: projImg12,
      link: "https://github.com/heshanjeewantha/e-learning-app-flutter",
      date: "Year 3, Semester 1",
      skills:  "flutter,node.js,mongodb",
    },
    {
      title: " Portfolio Website",
      description: "React.js",
      imgUrl: projImg1,
      link: "https://github.com/heshanjeewantha/personal-portfolio",
      date: "Year 3, Semester 1",
      skills:  "React.js",
    },
    {
      title: "ProductCRUD",
      description: "ASP.NETCore-MVC-EntityFramework-SQLServer",
      imgUrl: projImg7,
      link: "https://github.com/heshanjeewantha/CRUD-Operations-using-ASP.NET-Core-MVC-Entity-Framework-and-SQL-Server",
      date: "Year 3, Semester 1",
      skills:  "React.js",
    },
    {
      title: "Recipe Management System",
      description: "PHP, MySQL, HTML, CSS",
      imgUrl: projImg9,
      link: "https://github.com/heshanjeewantha/IWT-PROJECT-",
      date: "Apr 2023 - May 2023",
      skills: "PHP · HTML5 · CSS · PhpMyAdmin · MySQL",
    },
    {
      title: "Full Stack crud",
      description: "SpringBoot-and-React-CRUD,Java",
      imgUrl: projImg4,
      link: "https://github.com/heshanjeewantha/Full-Stack-Spring-Boot-and-React-CRUD",
      date: "Year 3, Semester 1",
      skills:  "Java",
    },
    {
      title: "Weather App – Full Stack Project",
      description: "React + Tailwind CSS,Node.js + Express,Auth0 (SPA + Auth0 React SDK)",
      imgUrl: pro9,
      link: "https://github.com/heshanjeewantha/weather-app.git",
      date: "Year 4, Semester 1",
      skills:  "Mernstack",
    },
     {
      title: " HotelMangement-.NET-React",
      description: ".NET-React",
      imgUrl: pro12,
      link: "https://github.com/heshanjeewantha/HotelMangement-.NET-React.git",
      date: "Year 4, Semester 1",
      skills:  ".NET-React",
    },
    
    {
      title: " laravel cms ",
      description: "laravel,php",
      imgUrl: pro11,
      link: "https://github.com/heshanjeewantha/web-app.git",
      date: "Year 4, Semester 1",
      skills:  "php",
    },
     {
      title: "fullsatck crud laravel ",
      description: "laravel,php",
      imgUrl: pro10,
      link: "https://github.com/heshanjeewantha/laravel11-crudProduct.git",
      date: "Year 4, Semester 1",
      skills:  "php",
    },
    
     {
      title: " Book Api (go)",
      description: "golang",
      imgUrl: pro13,
      link: "https://github.com/heshanjeewantha/book-api.git",
      date: "Year 4, Semester 1",
      skills:  "golang",
    },
    
     {
      title: " library-management-system",
      description: ".Net,React",
      imgUrl: pro16,
      link: "https://github.com/heshanjeewantha/library-management-system.git",
      date: "Year 4, Semester 1",
      skills:  ".net",
    },
     {
      title: " order mangemnt",
      description: "Next js",
      imgUrl: pro15,
      link: "https://github.com/heshanjeewantha/book-api.git",
      date: "Year 4, Semester 1",
      skills:  "next js",
    },
    
     {
      title: " Personal finance Tracker",
      description: "Springboot java",
      imgUrl: pro18,
      link: "https://github.com/heshanjeewantha/personalfinancetracker.git",
      date: "Year 4, Semester 1",
      skills:  "java",
    },
     {
      title: "REST Countries Explorerr",
      description: "React",
      imgUrl: pro19,
      link: "https://github.com/heshanjeewantha/rest_countries_api_react.git",
      date: "Year 4, Semester 1",
      skills:  "react",
    },

  ];

  const certificates = [
    {
      title: "AI/ML Engineer - Stage 1",
      issuer: "SLIIT",
      issued: "January 2025",
      credential: "bjmolljpvt",
      skills: "Artificial Intelligence (AI) · Python · TensorFlow · Machine Learning",
      link: "https://code.sliit.org/certificates/bjmolljpvt",
    },
    {
      title: "Azure Fundamentals",
      issuer: "Simplilearn",
      issued: "January 2025",
      skills: "Microsoft Azure",
      link: "https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIxNzI4IiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvNzc4ODAzN184MDQ2OTE0MTczNzIxMDU2NDkyOS5wbmciLCJ1c2VybmFtZSI6Imhlc2hhbiBKZWV3YW50aGEifQ%3D%3D&utm_source=shared-certificate&utm_medium=lms&utm_campaign=shared-certificate-promotion&referrer=https%3A%2F%2Flms.simplilearn.com%2Fdashboard%2Fcertificate&%24web_only=true&_branch_match_id=1354836618965133056&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXL87MLcjJ1EssKNDLyczL1k%2FVz8grdiy2SE9KD0yyrytKTUstKsrMS49PKsovL04tsvUBqkpN8cwDADd9foxBAAAA",
    },
    {
      title: "C# (Basic)",
      issuer: "HackerRank",
      issued: "January 2025",
      credential: "a06724facd17",
      link: "https://www.hackerrank.com/certificates/a06724facd17",
    },
    {
      title: "Introduction to C#",
      issuer: "Sololearn",
      issued: "January 2025",
      skills: "C# · Problem Analysis",
      link: "https://www.sololearn.com/certificates/CC-UHFI03HH",
    },
    {
      title: "Postman API Fundamentals Student Expert",
      issuer: "Postman",
      issued: "July 2024",
      skills: "API · Testing · Scripting",
      link: "https://badgr.com/public/assertions/GIvETbzNRcmDAcND-lPIeQ?identity__email=heshanjeewantha@gmail.com",
    },
    {
      title: "Python for Beginners",
      issuer: "University of Moratuwa",
      issued: "June 2024",
      credential: "pwK9SqGlxA",
      skills: "Python",
      link: "https://open.uom.lk/lms/mod/customcert/verify_certificate.php",
    },
    {
      title: "Create a Website Using WordPress",
      issuer: "Coursera",
      issued: "January 2024",
      credential: "RTZRRJ5MC6TZ",
      skills: "Web Hosting · WordPress",
      link: "https://www.coursera.org/account/accomplishments/verify/RTZRRJ5MC6TZ",
    },
    {
      title: "Communication and Interpersonal Skills at Work",
      issuer: "University of Leeds",
      skills: "Communication · Interpersonal Skills",
      link: "https://www.futurelearn.com/certificates/lgrol6y",
    },
  ];

  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col size={12}>
            <TrackVisibility>
              {({ isVisible }) => (
                <div
                  className={isVisible ? "animate__animated animate__fadeIn" : ""}
                >
                  <h2>Selected Work</h2>
                  <p className="project-intro">
                    A selection of projects and professional learning that
                    reflect my experience across modern software development.
                  </p>
                  <Tab.Container id="projects-tabs" defaultActiveKey="projects">
                    <Nav
                      variant="pills"
                      className="nav-pills mb-5 justify-content-center align-items-center"
                      id="pills-tab"
                    >
                      <Nav.Item>
                        <Nav.Link eventKey="projects">Projects</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="certificates">Certificates</Nav.Link>
                      </Nav.Item>
                    </Nav>
                    <Tab.Content
                      id="slideInUp"
                      className={isVisible ? "animate__animated animate__slideInUp" : ""}
                    >
                      <Tab.Pane eventKey="projects">
                        <Row className="project-grid">
                          {projects.map((project) => (
                            <Col xs={12} sm={6} lg={4} key={project.title}>
                              <a
                                className="project-card-link"
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View ${project.title.trim()} on GitHub`}
                              >
                                <ProjectCard {...project} />
                              </a>
                            </Col>
                          ))}
                        </Row>
                      </Tab.Pane>
                      <Tab.Pane eventKey="certificates">
                        <Row className="certificate-grid">
                          {certificates.map((certificate) => (
                            <Col xs={12} sm={6} lg={4} key={certificate.title}>
                              <CertificateCard {...certificate} />
                            </Col>
                          ))}
                        </Row>
                      </Tab.Pane>
                    </Tab.Content>
                  </Tab.Container>
                </div>
              )}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
      <img
        className="background-image-right"
        src={colorSharp2}
        alt="Background Design"
      ></img>
    </section>
  );
};
