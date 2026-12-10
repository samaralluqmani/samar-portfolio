import Image from "next/image";
import Icon from "./components/Icon";
import Reveal from "./components/Reveal";
const orbitSkills = [
  {
    title: "AI",
    subtitle: "Artificial Intelligence",
    icon: "chip" as const,
    position: "orbit-card-one",
  },
  {
    title: "Data",
    subtitle: "Data Analytics",
    icon: "chart" as const,
    position: "orbit-card-two",
  },
  {
    title: "ML",
    subtitle: "Machine Learning",
    icon: "spark" as const,
    position: "orbit-card-three",
  },
  {
    title: "Python",
    subtitle: "Development",
    icon: "code" as const,
    position: "orbit-card-four",
  },
];

const projects = [
  {
    title: "SlidePilot",
    category: "AI",
    year: "2026",
    description:
      "Turns PDF, Word, and text documents into editable PowerPoint decks. A FastAPI backend extracts document text, OpenAI structures the slide plan, and python-pptx renders the deck.",
    image: "/slidePilot.png",
    tech: [
      "Next.js",
      "TypeScript",
      "OpenAI API",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "python-pptx",
    ],
    github: "https://github.com/samaralluqmani/SlidePilot",
    demo: "/SlidePilotvid.mp4",
    featured: true,
  },
  {
    title: "MyBuddyGuide",
    category: "Full-Stack Web App",
    year: "2026",
    description:
      "Multi-role support platform connecting users with verified experts through assistance requests, appointments, real-time chat, notifications, and admin verification workflows.",
    image: "",
    tech: ["Next.js", "TypeScript", "Firebase Auth", "Firestore", "Tailwind CSS"],
    github: "",
    repositoryNote: "Private repository",
    demo: "",
    featured: false,
  },
  {
    title: "Titanic Survival Prediction",
    category: "Machine Learning",
    year: "2026",
    description:
      "Explored survival patterns by passenger class and sex, handled missing ages, and trained a logistic regression classifier. The project README reports 79.9% accuracy on the held-out test set.",
    image: "",
    tech: ["Python", "Pandas", "Scikit-learn", "Logistic Regression"],
    github: "https://github.com/samaralluqmani/titanic_survival_analysis",
    notebook: "https://github.com/samaralluqmani/titanic_survival_analysis/blob/main/Titanic_Survival_Analysis.ipynb",
    demo: "",
    featured: false,
  },
  {
    title: "Customer Churn Analysis",
    category: "Data Analysis",
    year: "2026",
    description: "Explores customer churn patterns and evaluates classification models using precision, recall, and decision thresholds.",
    image: "",
    tech: ["Python", "Pandas", "Machine Learning", "Data Analysis"],
    github: "",
    demo: "",
    featured: false,
  },
  {
    title: "Task Manager",
    category: "Web Development",
    year: "2025",
    description:
      "A PHP and MySQL web app where signed-in users can create, edit, delete, and track tasks.",
    image: "/task-manager.webp",
    imageAlt: "Arabic Task Manager dashboard showing three sample tasks and their statuses",
    tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/samaralluqmani/task_manager",
    demo: "",
    featured: false,
  },
];

const experiences = [
  {
    role: "IT Co-Trainee",
    company: "Tabuk Municipality",
    location: "Tabuk, Saudi Arabia",
    period: "Jun 2025 — Aug 2025",
    type: "Internship",
    description:
      "Completed practical training in an IT environment, contributing to web development, digital content management, and internal technical operations.",
    highlights: [
      "Built and improved responsive web pages using HTML, CSS, and Bootstrap.",
      "Applied Bootstrap Grid System to create structured and responsive layouts.",
      "Updated and organized digital content across web pages.",
      "Supported internal systems and day-to-day technical tasks.",
    ],
    technologies: ["HTML", "CSS", "Bootstrap", "IT Support"],
  },
];

const certificates = [
  {
    title: "Introduction to Artificial Intelligence",
    issuer: "KAUST Academy",
    year: "2025",
    logo: "KAUST",
    credential: "",
  },
  {
    title: "AWS Academy Cloud Foundations",
    issuer: "Amazon Web Services",
    year: "2024",
    logo: "AWS",
    credential: "",
  },
  {
    title: "Data Analysis with Python",
    issuer: "IBM",
    year: "2024",
    logo: "IBM",
    credential: "",
  },
  {
    title: "Machine Learning Foundations",
    issuer: "Coursera",
    year: "2025",
    logo: "C",
    credential: "",
  },
];

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen overflow-hidden bg-[#070b1d] text-white">

      {/* Hero */}
      <section
        id="home"
        className="relative flex min-h-screen items-center pt-24"
      >
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="stars" />
        <div className="noise-overlay" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 px-6 pb-14 pt-8 sm:py-20 lg:grid-cols-[0.95fr_1.05fr] lg:px-10">
          {/* Left */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-300/20 bg-purple-300/5 px-4 py-2 text-sm text-purple-100 backdrop-blur">
              <span className="status-dot" />
              Available for opportunities
            </div>

            <p className="mb-4 text-lg text-slate-200">
              Hi, I&apos;m
            </p>

            <h1 className="hero-name">
              Samar Alluqmani
            </h1>

            <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
              AI &amp; Data{" "}
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Analyst
              </span>
            </h2>

            <div className="my-7 h-1 w-14 rounded-full bg-gradient-to-r from-purple-500 to-blue-400" />

            <p className="max-w-xl text-lg leading-8 text-slate-300">
              I build AI-powered applications, explore data, and transform
              complex information into meaningful digital solutions.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#projects" className="primary-button">
                View Projects
                <Icon name="arrow" />
              </a>

              <a href="#contact" className="secondary-button">
                Contact Me
                <Icon name="mail" />
              </a>
            </div>

            <div className="mt-10 flex items-center gap-4">
              <span className="text-sm text-slate-400">
                Connect with me
              </span>

              <a
                href="https://github.com/samaralluqmani"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="social-button"
              >
                <Icon name="github" />
              </a>

              <a
                href="https://www.linkedin.com/in/samar-alluqmani-alluqmani-a26471375"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="social-button"
              >
                <Icon name="linkedin" />
              </a>

              <a
                href="mailto:samaralluqmani658@gmail.com"
                aria-label="Email"
                className="social-button"
              >
                <Icon name="mail" />
              </a>
            </div>
          </div>

          {/* Right */}
          <div className="hero-visual">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />

            <div className="core-glow" />

            <div className="core-card">
              <div className="core-icon">SA</div>

              <p className="mt-5 text-lg font-bold">AI × Data × Technology</p>

              <p className="mt-2 max-w-[230px] text-center text-sm leading-6 text-slate-300">
                Building intelligent solutions through code, analysis, and
                creativity.
              </p>
            </div>

            {orbitSkills.map((skill) => (
              <div
                key={skill.title}
                className={`orbit-card ${skill.position}`}
              >
                <Icon name={skill.icon} size={24} />

                <div>
                  <p className="font-bold">{skill.title}</p>
                  <p className="text-xs text-slate-300">
                    {skill.subtitle}
                  </p>
                </div>
              </div>
            ))}

            <span className="spark spark-one">✦</span>
            <span className="spark spark-two">✦</span>
            <span className="spark spark-three">✦</span>
          </div>
        </div>

        <a href="#about" className="scroll-indicator" aria-label="About me">
          <span />
        </a>
      </section>
      {/* About Section */}
      <section id="about" className="about-section">
        <div className="about-glow about-glow-one" />
        <div className="about-glow about-glow-two" />

        <div className="about-container">
          {/* Section heading */}
          <Reveal className="about-heading">
            <span className="section-label">ABOUT ME</span>

            <h2 className="section-title">
              Get to know <span>me</span>
            </h2>

            <p className="section-description">
              A quick introduction to my background, interests, and the kind of
              solutions I enjoy building.
            </p>
          </Reveal>

          <div className="about-grid">
            {/* Left content */}
            <Reveal delay={0.1} className="about-content">
              <div className="about-intro-card">
                <div className="about-profile">
                  <div className="about-avatar">SA</div>

                  <div>
                    <p className="about-name">Samar Alluqmani</p>
                    <p className="about-role">
                      IT Graduate · AI &amp; Data Enthusiast
                    </p>
                  </div>
                </div>

                <p className="about-text">
                  I&apos;m an Information Technology graduate from the University
                  of Tabuk with a strong interest in Artificial Intelligence,
                  Machine Learning, Data Analysis, and software development.
                </p>

                <p className="about-text">
                  I enjoy transforming ideas into useful digital solutions,
                  analyzing data to uncover meaningful insights, and continuously
                  expanding my technical skills through practical projects.
                </p>

                <div className="about-tags">
                  <span>Problem Solver</span>
                  <span>Fast Learner</span>
                  <span>Detail-Oriented</span>
                  <span>Team Player</span>
                </div>

                <a href="#projects" className="about-button">
                  Explore My Projects
                  <Icon name="arrow" />
                </a>
              </div>
            </Reveal>

            {/* Right cards */}
            <div className="about-cards">
              <Reveal delay={0.1}>
                <article className="info-card">
                  <div className="info-card-icon">🎓</div>
                  <div>
                    <p className="info-card-label">Education</p>
                    <h3>Information Technology</h3>
                    <p>University of Tabuk</p>
                    <span>Graduated in 2025</span>
                  </div>
                </article>
              </Reveal>

              <Reveal delay={0.2}>
                <article className="info-card">
                  <div className="info-card-icon">📍</div>

                  <div>
                    <p className="info-card-label">Location</p>
                    <h3>Tabuk, Saudi Arabia</h3>
                    <p>Open to professional opportunities</p>
                    <span>Remote &amp; On-site</span>
                  </div>
                </article>
              </Reveal>

              <Reveal delay={0.3}>
                <article className="info-card">
                  <div className="info-card-icon">🤖</div>

                  <div>
                    <p className="info-card-label">Focus</p>
                    <h3>AI &amp; Data</h3>
                    <p>Machine Learning, analytics and intelligent applications</p>
                    <span>Technology with impact</span>
                  </div>
                </article>
              </Reveal>

              <Reveal delay={0.4}>
                <article className="info-card">
                  <div className="info-card-icon">🚀</div>

                  <div>
                    <p className="info-card-label">Current Goal</p>
                    <h3>Building &amp; Learning</h3>
                    <p>Creating stronger projects and developing practical skills</p>
                    <span>Continuous growth</span>
                  </div>
                </article>
              </Reveal>
            </div>
          </div>

          {/* Stats */}
          <div className="about-stats">
            <div className="stat-item">
              <strong>4.29</strong>
              <span>GPA out of 5</span>
            </div>

            <div className="stat-divider" />

            <div className="stat-item">
              <strong>4+</strong>
              <span>Technical Projects</span>
            </div>

            <div className="stat-divider" />

            <div className="stat-item">
              <strong>AI</strong>
              <span>Primary Interest</span>
            </div>

            <div className="stat-divider" />

            <div className="stat-item">
              <strong>2025</strong>
              <span>Graduation Year</span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <div className="projects-glow projects-glow-one" />
        <div className="projects-glow projects-glow-two" />

        <div className="projects-container">

          {/* Heading */}
          <Reveal className="projects-heading">
            <div>
              <span className="section-label">FEATURED WORK</span>

              <h2 className="section-title">
                Things I&apos;ve <span>built</span>
              </h2>

              <p className="section-description">
                A selection of projects where I&apos;ve explored artificial
                intelligence, machine learning, data analysis, and web development.
              </p>
            </div>
          </Reveal>

          {/* Featured Project */}
          {projects
            .filter((project) => project.featured)
            .map((project) => (
              <Reveal key={project.title} delay={0.1}>
                <article className="featured-project">
                  {/* Browser Preview */}
                  <div className="featured-project-preview">
                    <div className="browser-frame">
                      <div className="browser-toolbar">
                        <div className="browser-dots">
                          <span />
                          <span />
                          <span />
                        </div>

                        <div className="browser-address">
                          SlidePilot preview
                        </div>
                      </div>

                      <div className="browser-content">
                        <Image
                          src={project.image}
                          fill
                          sizes="(max-width: 700px) 92vw, (max-width: 1050px) 85vw, 680px"
                          alt={`${project.title} project preview`}
                        />
                      </div>
                    </div>

                    <div className="featured-badge">
                      <span className="featured-dot" />
                      Featured Project
                    </div>
                  </div>
                  {/* Project Info */}
                  <div className="featured-project-content">

                    <div className="project-meta">
                      <span>{project.category}</span>
                      <span>•</span>
                      <span>{project.year}</span>
                    </div>

                    <h3>{project.title}</h3>

                    <p className="featured-description">
                      {project.description}
                    </p>

                    {/* Feature Flow */}
                    <div className="project-flow">
                      <div>
                        <span className="flow-icon"><Icon name="file" size={22} /></span>
                        <strong>Input</strong>
                        <small>PDF · DOCX · TXT</small>
                      </div>

                      <span className="flow-arrow"><Icon name="arrow" size={14} /></span>

                      <div>
                        <span className="flow-icon"><Icon name="spark" size={22} /></span>
                        <strong>AI</strong>
                        <small>Analyze &amp; Structure</small>
                      </div>

                      <span className="flow-arrow"><Icon name="arrow" size={14} /></span>

                      <div>
                        <span className="flow-icon"><Icon name="chart" size={22} /></span>
                        <strong>Output</strong>
                        <small>PowerPoint</small>
                      </div>
                    </div>

                    {/* Tech */}
                    <div className="project-tech">
                      {project.tech.map((technology) => (
                        <span key={technology}>
                          {technology}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="project-actions">
                      {project.github && (
                        <a
                          href={project.github}
                          className="project-button project-button-secondary"
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Icon name="github" />
                          GitHub
                        </a>
                      )}

                      {project.demo && (
                        <a
                          href={project.demo}
                          className="project-button project-button-primary"
                          target="_blank"
                          rel="noreferrer"
                        >
                          {project.title === "SlidePilot"
                            ? "Watch Demo"
                            : "Live Demo"}
                          <Icon name={project.title === "SlidePilot" ? "play" : "external"} />
                        </a>
                      )}
                    </div>

                  </div>

                </article>
              </Reveal>
            ))}

          {/* Other Projects */}
          <div className="projects-subheading">
            <div>
              <span>MORE PROJECTS</span>
              <h3>Explore my other work</h3>
            </div>

            <div className="projects-line" />
          </div>

          <div className="projects-grid">

            {projects
              .filter((project) => !project.featured)
              .map((project, index) => (
                <Reveal key={project.title} delay={index * 0.1}>
                  <article
                    className="project-card"
                    key={project.title}
                  >

                    {project.image && project.imageAlt ? (
                      <a
                        href={project.image}
                        className="project-preview"
                        aria-label={`View full ${project.title} screenshot`}
                      >
                        <Image
                          src={project.image}
                          alt={project.imageAlt}
                          fill
                          sizes="(max-width: 700px) 92vw, (max-width: 1050px) 45vw, 360px"
                        />
                      </a>
                    ) : (
                      <div className={`project-placeholder project-placeholder-${index + 1}`} aria-hidden="true">
                        <div className="placeholder-grid" />
                        <div className="placeholder-content">
                          <span className="placeholder-icon">
                            {project.title === "MyBuddyGuide" && "🤝"}
                            {project.title === "Titanic Survival Prediction" && "🚢"}
                            {project.title === "Customer Churn Analysis" && "📈"}
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="project-card-content">

                      <div className="project-meta">
                        <span>{project.category}</span>
                        <span>•</span>
                        <span>{project.year}</span>
                      </div>

                      <h3>{project.title}</h3>

                      <p>
                        {project.description}
                      </p>

                      <div className="project-tech small">
                        {project.tech.map((technology) => (
                          <span key={technology}>
                            {technology}
                          </span>
                        ))}
                      </div>

                      {("notebook" in project || "repositoryNote" in project || project.github) && (
                        <div className="card-bottom">
                          {project.github ? (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                            >
                              GitHub <Icon name="external" size={13} />
                            </a>
                          ) : "repositoryNote" in project ? (
                            <span className="text-sm text-slate-300">{project.repositoryNote}</span>
                          ) : null}

                          {"notebook" in project && (
                            <a href={project.notebook} target="_blank" rel="noreferrer">
                              View notebook <Icon name="external" size={13} />
                            </a>
                          )}
                        </div>
                      )}

                    </div>

                  </article>
                </Reveal>

              ))}

          </div>

        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills-section">
        <div className="skills-glow skills-glow-one" />
        <div className="skills-glow skills-glow-two" />

        <div className="skills-container">
          <Reveal className="skills-heading">
            <span className="section-label">SKILLS & TOOLS</span>

            <h2 className="section-title">
              Technologies I <span>work with</span>
            </h2>

            <p className="section-description">
              A mix of programming, data, AI, and development tools I use across
              projects and practical work.
            </p>
          </Reveal>

          <div className="skills-layout">
            {/* Languages & Development */}
            <Reveal delay={0.1}>
              <article className="skill-group">
                <div className="skill-group-header">
                  <div>
                    <span className="skill-group-number">01</span>
                    <h3>Languages & Development</h3>
                  </div>

                  <span className="skill-group-icon">{"</>"}</span>
                </div>

                <div className="skill-list">
                  <div className="skill-item">
                    <div className="skill-logo">🐍</div>
                    <div>
                      <strong>Python</strong>
                      <span>Programming & Automation</span>
                    </div>
                  </div>

                  <div className="skill-item">
                    <div className="skill-logo">TS</div>
                    <div>
                      <strong>TypeScript</strong>
                      <span>Modern Web Development</span>
                    </div>
                  </div>

                  <div className="skill-item">
                    <div className="skill-logo">⚛</div>
                    <div>
                      <strong>React</strong>
                      <span>Frontend Development</span>
                    </div>
                  </div>

                  <div className="skill-item">
                    <div className="skill-logo">N</div>
                    <div>
                      <strong>Next.js</strong>
                      <span>Full-stack Web Apps</span>
                    </div>
                  </div>

                  <div className="skill-item">
                    <div className="skill-logo">PHP</div>
                    <div>
                      <strong>PHP</strong>
                      <span>Backend Development</span>
                    </div>
                  </div>

                  <div className="skill-item">
                    <div className="skill-logo">SQL</div>
                    <div>
                      <strong>SQL</strong>
                      <span>Database Queries</span>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* AI & Data */}
            <Reveal delay={0.2}>
              <article className="skill-group featured-skill-group">
                <div className="skill-group-header">
                  <div>
                    <span className="skill-group-number">02</span>
                    <h3>AI & Data</h3>
                  </div>

                  <span className="skill-group-icon">✦</span>
                </div>

                <div className="skill-list">
                  <div className="skill-item">
                    <div className="skill-logo">🤖</div>
                    <div>
                      <strong>Machine Learning</strong>
                      <span>Classification & Regression</span>
                    </div>
                  </div>

                  <div className="skill-item">
                    <div className="skill-logo">Pd</div>
                    <div>
                      <strong>Pandas</strong>
                      <span>Data Analysis</span>
                    </div>
                  </div>

                  <div className="skill-item">
                    <div className="skill-logo">NP</div>
                    <div>
                      <strong>NumPy</strong>
                      <span>Numerical Computing</span>
                    </div>
                  </div>

                  <div className="skill-item">
                    <div className="skill-logo">ML</div>
                    <div>
                      <strong>Scikit-learn</strong>
                      <span>Machine Learning Models</span>
                    </div>
                  </div>

                  <div className="skill-item">
                    <div className="skill-logo">BI</div>
                    <div>
                      <strong>Power BI</strong>
                      <span>Dashboards & Visualization</span>
                    </div>
                  </div>

                  <div className="skill-item">
                    <div className="skill-logo">AI</div>
                    <div>
                      <strong>OpenAI API</strong>
                      <span>AI-powered Applications</span>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Tools */}
            <Reveal delay={0.3}>
              <article className="skill-group">
                <div className="skill-group-header">
                  <div>
                    <span className="skill-group-number">03</span>
                    <h3>Tools & Platforms</h3>
                  </div>

                  <span className="skill-group-icon">⚙</span>
                </div>

                <div className="skill-list">
                  <div className="skill-item">
                    <div className="skill-logo">GH</div>
                    <div>
                      <strong>Git & GitHub</strong>
                      <span>Version Control</span>
                    </div>
                  </div>

                  <div className="skill-item">
                    <div className="skill-logo">AWS</div>
                    <div>
                      <strong>AWS</strong>
                      <span>Cloud & AI Services</span>
                    </div>
                  </div>

                  <div className="skill-item">
                    <div className="skill-logo">VS</div>
                    <div>
                      <strong>VS Code</strong>
                      <span>Development Environment</span>
                    </div>
                  </div>

                  <div className="skill-item">
                    <div className="skill-logo">XL</div>
                    <div>
                      <strong>Excel</strong>
                      <span>Data & Reporting</span>
                    </div>
                  </div>

                  <div className="skill-item">
                    <div className="skill-logo">DB</div>
                    <div>
                      <strong>MySQL</strong>
                      <span>Relational Databases</span>
                    </div>
                  </div>

                  <div className="skill-item">
                    <div className="skill-logo">UI</div>
                    <div>
                      <strong>Tailwind CSS</strong>
                      <span>Responsive UI Design</span>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>

          <div className="skills-footer">
            <span className="skills-footer-dot" />
            <p>
              Currently expanding my skills in AI engineering, modern web
              development, and cloud technologies.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="experience-section">
        <div className="experience-glow experience-glow-one" />
        <div className="experience-glow experience-glow-two" />

        <div className="experience-container">
          {/* Heading */}
          <Reveal className="experience-heading">
            <span className="section-label">EXPERIENCE</span>

            <h2 className="section-title">
              My professional <span>journey</span>
            </h2>

            <p className="section-description">
              Practical experience that helped me strengthen my technical,
              problem-solving, and professional skills.
            </p>
          </Reveal>

          {/* Timeline */}
          <div className="experience-timeline">
            {experiences.map((experience, index) => (
              <Reveal key={experience.company} delay={index * 0.1}>
                <div className="experience-item" key={experience.company}>
                  {/* Timeline */}
                  <div className="timeline-column">
                    <span className="timeline-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="timeline-marker">
                      <span />
                    </div>

                    <div className="timeline-line" />
                  </div>

                  {/* Experience Card */}
                  <article className="experience-card">
                    <div className="experience-card-top">
                      <div>
                        <div className="experience-meta">
                          <span>{experience.type}</span>
                          <span>•</span>
                          <span>{experience.period}</span>
                        </div>

                        <h3>{experience.role}</h3>

                        <div className="experience-company">
                          <span className="company-icon">TM</span>

                          <div>
                            <strong>{experience.company}</strong>
                            <span>{experience.location}</span>
                          </div>
                        </div>
                      </div>

                      <div className="experience-status">
                        <span />
                        Completed
                      </div>
                    </div>

                    <p className="experience-description">
                      {experience.description}
                    </p>

                    <div className="experience-divider" />

                    <div className="experience-details">
                      <div>
                        <span className="experience-small-title">
                          KEY CONTRIBUTIONS
                        </span>

                        <ul className="experience-highlights">
                          {experience.highlights.map((highlight) => (
                            <li key={highlight}>
                              <Icon name="external" />
                              <p>{highlight}</p>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="experience-tech-area">
                        <span className="experience-small-title">
                          TECHNOLOGIES
                        </span>

                        <div className="experience-tech">
                          {experience.technologies.map((technology) => (
                            <span key={technology}>{technology}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              </Reveal>
            ))}

            {/* Future */}
            <div className="timeline-future">
              <div className="timeline-future-marker">
                <span />
              </div>

              <div>
                <span>WHAT&apos;S NEXT?</span>
                <p>Ready for the next opportunity.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Certificates Section */}
      <section id="certificates" className="certificates-section">
        <div className="certificates-glow certificates-glow-one" />
        <div className="certificates-glow certificates-glow-two" />

        <div className="certificates-container">
          <Reveal className="certificates-heading">
            <div>
              <span className="section-label">CERTIFICATES</span>

              <h2 className="section-title">
                Learning & <span>certifications</span>
              </h2>

              <p className="section-description">
                Selected courses and programs that have helped strengthen my
                knowledge across AI, data, cloud, and technology.
              </p>
            </div>

            <span className="certificates-count">
              {String(certificates.length).padStart(2, "0")} Credentials
            </span>
          </Reveal>

          <div className="certificates-grid">
            {certificates.map((certificate, index) => (
              <Reveal key={certificate.title} delay={index * 0.08}>
                <article className="certificate-card" key={certificate.title}>
                  <div className="certificate-paper">
                    <div className="certificate-top">
                      <div className="certificate-logo">
                        {certificate.logo}
                      </div>

                      <span className="certificate-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="certificate-content">
                      <span className="certificate-label">
                        CERTIFICATE
                      </span>

                      <h3>{certificate.title}</h3>

                      <div className="certificate-rule" />

                      <p>{certificate.issuer}</p>
                      <span className="certificate-year">
                        {certificate.year}
                      </span>
                    </div>

                    <div className="certificate-bottom">
                      <div className="certificate-seal">
                        <span>✓</span>
                      </div>

                      {certificate.credential ? (
                        <a
                          href={certificate.credential}
                          target="_blank"
                          rel="noreferrer"
                        >
                          View Credential
                          <Icon name="external" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="certificates-footer">
            <div>
              <span className="certificates-footer-icon">✦</span>

              <p>
                Continuously learning and expanding my technical knowledge.
              </p>
            </div>

            <a href="/Samar_Alluqmani_CV.pdf" target="_blank" rel="noreferrer" className="all-certificates-link">
              View résumé
              <Icon name="arrow" />
            </a>
          </div>
        </div>
      </section>
      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="contact-glow contact-glow-one" />
        <div className="contact-glow contact-glow-two" />

        <div className="contact-container">
          <Reveal className="contact-panel">
            <div className="contact-copy">
              <span className="section-label">LET&apos;S CONNECT</span>

              <h2 className="contact-title">
                Let&apos;s build something <span>meaningful.</span>
              </h2>

              <p className="contact-description">
                I&apos;m open to professional opportunities, collaborations, and
                interesting projects in AI, data, and technology.
              </p>

              <a
                href="mailto:samaralluqmani658@gmail.com"
                className="contact-main-button"
              >
                Get in touch
                <Icon name="external" />
              </a>
            </div>

            <div className="contact-links">
              <a
                href="mailto:samaralluqmani658@gmail.com"
                className="contact-card"
              >
                <div className="contact-icon"><Icon name="mail" size={22} /></div>

                <div>
                  <span>Email</span>
                  <strong>samaralluqmani658@gmail.com</strong>
                </div>

                <span className="contact-arrow"><Icon name="external" /></span>
              </a>

              <a
                href="https://github.com/samaralluqmani"
                target="_blank"
                rel="noreferrer"
                className="contact-card"
              >
                <div className="contact-icon"><Icon name="github" size={22} /></div>

                <div>
                  <span>GitHub</span>
                  <strong>View my repositories</strong>
                </div>

                <span className="contact-arrow"><Icon name="external" /></span>
              </a>

              <a
                href="https://www.linkedin.com/in/samar-alluqmani-alluqmani-a26471375"
                target="_blank"
                rel="noreferrer"
                className="contact-card"
              >
                <div className="contact-icon"><Icon name="linkedin" size={22} /></div>

                <div>
                  <span>LinkedIn</span>
                  <strong>Connect with me professionally</strong>
                </div>

                <span className="contact-arrow"><Icon name="external" /></span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

    </main>
  );
}