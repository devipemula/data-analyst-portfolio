
import './App.css'

const skills = [
  'Python', 'SQL', 'Pandas', 'NumPy',
  'Matplotlib', 'Seaborn', 'Plotly', 'SQLite',
  'Jupyter Notebook', 'Git & GitHub',
  'Web Research', 'AI Tools'
]

function App() {
  const handleNavClick = (event, sectionId) => {
    event.preventDefault()

    const section = document.getElementById(sectionId)

    if (section) {
      const navbarHeight = 85
      const top =
        section.getBoundingClientRect().top +
        window.scrollY -
        navbarHeight

      window.scrollTo({
        top: top,
        behavior: 'smooth'
      })

      window.history.replaceState(null, '', `#${sectionId}`)
    }
  }

  return (
    <div className="portfolio">

      <nav className="navbar">
        <a
          href="#home"
          className="brand"
          onClick={(e) => handleNavClick(e, 'home')}
        >
          DEVI<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home" onClick={(e) => handleNavClick(e, 'home')}>Home</a>
          <a href="#about" onClick={(e) => handleNavClick(e, 'about')}>About</a>
          <a href="#skills" onClick={(e) => handleNavClick(e, 'skills')}>Skills</a>
          <a href="#projects" onClick={(e) => handleNavClick(e, 'projects')}>Projects</a>
          <a href="#education" onClick={(e) => handleNavClick(e, 'education')}>Education</a>
          <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')}>Contact</a>
        </div>

        <a
          href="#contact"
          className="nav-btn"
          onClick={(e) => handleNavClick(e, 'contact')}
        >
          Let's Talk ↗
        </a>
      </nav>

      <main>

        <section className="hero-section" id="home">
          <div className="hero-content">
            <p className="eyebrow">HELLO, WELCOME TO MY PORTFOLIO</p>

            <h1>
              Hi, I'm <span>Devi.</span><br />
              Aspiring<br />
              <span className="outline-text">Data Analyst.</span>
            </h1>

            <p className="hero-description">
              Computer Science graduate passionate about data,
              research and technology. I transform raw information
              into meaningful insights and practical solutions.
            </p>

            <div className="hero-buttons">
              <a
                href="#projects"
                className="primary-btn"
                onClick={(e) => handleNavClick(e, 'projects')}
              >
                Explore My Work ↗
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <strong>40</strong>
                <small>Fund Schemes Analyzed</small>
              </div>
              <div>
                <strong>18+</strong>
                <small>EDA Visualizations</small>
              </div>
              <div>
                <strong>3</strong>
                <small>Practical Projects</small>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <div className="visual-top">
                <span>DATA ANALYTICS</span>
                <span className="live-dot">● CREATIVE</span>
              </div>

              <div className="chart-bars">
                {[45, 70, 55, 90, 65, 100, 75, 88].map((height, i) => (
                  <div key={i} style={{ height: `${height}%` }} />
                ))}
              </div>

              <div className="visual-bottom">
                <span>DATA</span>
                <span>INSIGHTS</span>
                <span>IMPACT</span>
              </div>
            </div>

            <div className="floating-tag">
              ✦ Python · SQL · Analytics
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <p className="eyebrow">GET TO KNOW ME</p>
          <h2>About <span>Me.</span></h2>

          <p>
            I am a Computer Science and Engineering graduate from
            PACE College with a CGPA of 8.1. I am interested in
            Data Analytics, technology, online research and
            problem-solving. Through practical projects, I have
            explored data cleaning, analysis, visualization and
            website development. I enjoy learning new tools,
            working independently and turning information into
            useful insights.
          </p>
        </section>

        <section className="skills-section" id="skills">
          <p className="eyebrow">MY TECHNICAL TOOLKIT</p>
          <h2>Skills & <span>Tools.</span></h2>

          <div className="skills-grid">
            {skills.map(skill => (
              <div className="skill-card" key={skill}>
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="projects-section" id="projects">
          <p className="eyebrow">WHAT I HAVE WORKED ON</p>
          <h2>My <span>Projects.</span></h2>

          <div className="project-card">
            <div className="project-number">01 / DATA ANALYTICS CAPSTONE</div>
            <h3>Mutual Fund Analytics</h3>

            <p>
              Analyzed 40 mutual fund schemes using financial
              performance metrics, benchmark comparisons, investor
              transaction data and exploratory data analysis.
              Created 18 visualizations to explore trends,
              investor demographics and fund performance.
            </p>

            <div className="project-tags">
              {['Python', 'Pandas', 'NumPy', 'SQL',
                'SQLite', 'Plotly', 'Seaborn'].map(tag => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <a
              href="https://github.com/devipemula/bluestock-mf-capstone"
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View Project on GitHub ↗
            </a>
          </div>

          <div className="project-card extra-project">
            <div className="project-number">02 / WEB DEVELOPMENT</div>
            <h3>E-commerce Website for Farmers</h3>

            <p>
              Developed an e-commerce website concept for farmers
              and food or vegetable products, with a fitness-focused
              feature providing personalized protein and calorie
              intake recommendations.
            </p>

            <div className="project-tags">
              <span>Web Development</span>
              <span>Problem Solving</span>
            </div>
          </div>

          <div className="project-card extra-project">
            <div className="project-number">03 / AI & CONTENT</div>
            <h3>AI UGC & Short-Form Content</h3>

            <p>
              Created faceless UGC-style concepts, product-focused
              scripts and storyboards for skincare, jewellery
              and fashion content.
            </p>

            <div className="project-tags">
              <span>AI Tools</span>
              <span>Content Creation</span>
              <span>Research</span>
            </div>
          <a
  href="https://github.com/devipemula/ugcstudio-ai"
  target="_blank"
  rel="noreferrer"
  className="project-link"
>
  View Project on GitHub ↗
</a>
</div>

        </section>

        <section className="about-section" id="education">
          <p className="eyebrow">MY ACADEMIC BACKGROUND</p>
          <h2>Education <span>& Learning.</span></h2>

          <div className="education-list">
            <div className="education-card">
              <h3>B.Tech – Computer Science & Engineering</h3>
              <p>PACE College</p>
              <strong>CGPA: 8.1</strong>
            </div>

            <div className="education-card">
              <h3>Intermediate</h3>
              <p>Sri Gayatri Junior College</p>
              <strong>81.5%</strong>
            </div>

            <div className="education-card">
              <h3>10th Standard</h3>
              <p>ZPHS</p>
              <strong>90%</strong>
            </div>
          </div>
        </section>

        <section className="skills-section">
          <p className="eyebrow">MORE ABOUT ME</p>
          <h2>Beyond <span>Technology.</span></h2>

          <div className="skills-grid">
            {[
              'English – Professional',
              'Telugu – Native',
              'Online Research',
              'Proofreading',
              'Content Relevance Evaluation',
              'Independent Remote Work',
              'Time Management',
              'Attention to Detail'
            ].map(item => (
              <div className="skill-card" key={item}>
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <p className="eyebrow">LET'S CONNECT</p>

          <h2>
            Let's create something<br />
            <span>meaningful with data.</span>
          </h2>

          <p className="contact-description">
            Open to entry-level Data Analyst opportunities,
            collaborations and exciting projects.
          </p>

          <div className="contact-links">

            <a href="mailto:devipemula@gmail.com" className="contact-link">
              <span className="contact-icon">📧</span>
              <span className="contact-info">
                <small>EMAIL ME</small>
                <strong>devipemula@gmail.com</strong>
              </span>
              <span className="contact-arrow">↗</span>
            </a>

            <a
              href="https://www.linkedin.com/in/devi-pemula-991663330/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              <span className="contact-icon">💼</span>
              <span className="contact-info">
                <small>CONNECT WITH ME</small>
                <strong>LinkedIn Profile</strong>
              </span>
              <span className="contact-arrow">↗</span>
            </a>

            <a
              href="https://github.com/devipemula"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              <span className="contact-icon">💻</span>
              <span className="contact-info">
                <small>EXPLORE MY PROJECTS</small>
                <strong>GitHub Profile</strong>
              </span>
              <span className="contact-arrow">↗</span>
            </a>

            <a
              href="https://www.instagram.com/deviizzzz/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              <span className="contact-icon">📸</span>
              <span className="contact-info">
                <small>FOLLOW ME</small>
                <strong>Instagram</strong>
              </span>
              <span className="contact-arrow">↗</span>
            </a>

          </div>
        </section>

      </main>

      <footer>
        <a
          href="#home"
          className="brand"
          onClick={(e) => handleNavClick(e, 'home')}
        >
          DEVI<span>.</span>
        </a>

        <p>Designed with passion for data & technology · © 2026</p>
      </footer>

    </div>
  )
}

export default App
