import profile from "./assets/profile.png"

import {
  FaLinkedin,
  FaInstagram,
  FaWhatsapp,
  FaXTwitter
} from "react-icons/fa6"

function App() {
  return (
    <>

      <nav className="navbar">
        <h2 className="logo">Suryakanta</h2>

        <ul className="nav-links">
          <li><a href="#">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section className="hero">

        <div className="hero-left">
          <h1>Hi, I'm Suryakanta</h1>

          <p>
            Business Development | Recruitment | Client Success
          </p>
          
        </div>

        <div className="hero-right">
          <img src={profile} alt="Profile" className="profile-img" />
        </div>

      </section>

      <section className="about" id="about">

        <h2>About Me</h2>

        <p>
          I’m a Business Development and Recruitment professional
          passionate about client success, hiring strategy,
          and building strong professional relationships.
        </p>

        <p>
          I specialize in lead generation, recruitment coordination,
          client communication, and business growth initiatives.
        </p>

      </section>

      <section className="skills" id="skills">

        <h2>Skills</h2>

        <div className="skills-container">

          <div className="skill-card">
            <h3>Business Development</h3>
          </div>

          <div className="skill-card">
            <h3>Recruitment</h3>
          </div>

          <div className="skill-card">
            <h3>Client Success</h3>
          </div>

          <div className="skill-card">
            <h3>Lead Generation</h3>
          </div>

          <div className="skill-card">
            <h3>Client Communication</h3>
          </div>

          <div className="skill-card">
            <h3>Account Management</h3>
          </div>

          <div className="skill-card">
            <h3>LinkedIn Sourcing</h3>
          </div>

          <div className="skill-card">
            <h3>CRM Management</h3>
          </div>

          <div className="skill-card">
            <h3>Email Outreach</h3>
          </div>

          <div className="skill-card">
            <h3>Negotiation</h3>
          </div>

        </div>

      </section>

      <section className="projects" id="projects">

        <h2>Projects</h2>

        <div className="projects-container">

          <div className="project-card">
            <h3>Portfolio Website</h3>

            <p>
              Personal portfolio website built using React and CSS
              to showcase skills, projects, and contact details.
            </p>
          </div>

          <div className="project-card">
            <h3>Recruitment Dashboard</h3>

            <p>
              Simple recruitment tracking interface for managing
              candidates, clients, and hiring workflow.
            </p>
          </div>

          <div className="project-card">
            <h3>Lead Generation System</h3>

            <p>
              Organized lead generation workflow using LinkedIn,
              email outreach, and CRM tracking methods.
            </p>
          </div>

        </div>

      </section>

      <section className="contact" id="contact">

        <h2>Contact Me</h2>

        <div className="contact-container">

          <p>
            <strong>Email:</strong> msuryakanta098@gmail.com
          </p>

          <p>
            <strong>Location:</strong> Bangalore, India
          </p>

          <div className="social-buttons">

            <a
              href="https://www.linkedin.com/in/suryakanta-mishra-5a7b44143"
              target="_blank"
              rel="noreferrer"
              className="social-btn"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://x.com/suryamishra98"
              target="_blank"
              rel="noreferrer"
              className="social-btn"
            >
              <FaXTwitter />
            </a>

            <a
              href="https://www.instagram.com/mishrasurya98/"
              target="_blank"
              rel="noreferrer"
              className="social-btn"
            >
              <FaInstagram />
            </a>

            <a
              href="https://wa.me/919113231093"
              target="_blank"
              rel="noreferrer"
              className="social-btn whatsapp-btn"
            >
              <FaWhatsapp />
            </a>

          </div>

        </div>

      </section>

      <footer className="footer">
        <p>© 2026 Suryakanta. All Rights Reserved.</p>
      </footer>

    </>
  )
}

export default App