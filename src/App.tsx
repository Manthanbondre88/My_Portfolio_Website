import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  BriefcaseBusiness,
  Check,
  Code2,
  ExternalLink,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Send,
  Sparkles,
  Sun,
  Terminal,
  Twitter,
  X,
} from 'lucide-react';

const roles = ['Aspiring Data Analyst', 'Website Developer', 'AI Enthusiast'];

const technicalSkills = [
  { name: 'Python', value: 90 },
  { name: 'HTML / CSS', value: 85 },
  { name: 'JavaScript', value: 75 },
  { name: 'SQL', value: 70 },
];

const tools = ['VS Code', 'Git', 'Figma', 'Notion', 'ChatGPT', 'Bolt.new'];

const experiences = [
  {
    role: 'Web Developer Intern',
    company: 'Widesoftech Pvt Ltd',
    duration: 'September 2026 · 1 month',
    points: [
      'Built and refined responsive web experiences while working closely with a practical product brief.',
      'Applied modern web development patterns to turn ideas into clear, usable interfaces.',
      'Gained hands-on experience collaborating, debugging, and shipping work in a professional environment.',
    ],
  },
  {
    role: 'Independent Builder',
    company: 'Personal projects & hackathons',
    duration: '2024 — Present',
    points: [
      'Explore AI workflows, software development, data analytics, and cloud concepts through hands-on builds.',
      'Collaborate in tech events and hackathons to move from early research to working prototypes.',
      'Continuously document learnings and improve the craft behind each new project.',
    ],
  },
];

const projects = [
  {
    number: '01',
    icon: <Bot size={22} strokeWidth={1.8} />,
    name: 'AIRGUARD AI',
    description: 'A multi-agent AI concept for making air-pollution management more proactive and human-centered.',
    accent: 'indigo',
    tags: ['AI Agents', 'Research', 'Python'],
    fullDescription: 'AIRGUARD AI is a concept for tackling air pollution with a team of specialised AI agents: one monitors live sensor data, one predicts pollution spikes, and one suggests practical actions for citizens and authorities. The goal is to shift air-quality management from reacting after the fact to preventing the worst days before they happen.',
    techStack: ['Python', 'AI Agents', 'Data Analysis', 'Research'],
  },
  {
    number: '02',
    icon: <BarChart3 size={22} strokeWidth={1.8} />,
    name: 'Business Research AI',
    description: 'A hackathon-built research assistant that turns scattered business questions into useful insights.',
    accent: 'lime',
    tags: ['AI Workflow', 'Research', 'Hackathon'],
    fullDescription: 'Built during a hackathon, Business Research AI is an assistant that takes a scattered business question, gathers and compares relevant sources, and returns a clear summary of the useful insights. It was designed to cut hours of manual research down to a few minutes of focused reading.',
    techStack: ['AI Workflow', 'Prompt Engineering', 'Research', 'Hackathon Prototyping'],
  },
  {
    number: '03',
    icon: <Code2 size={22} strokeWidth={1.8} />,
    name: 'Widesoftech Web Build',
    description: 'A polished website experience created during a web development internship in Nagpur.',
    accent: 'orange',
    tags: ['HTML / CSS', 'JavaScript', 'Web'],
    fullDescription: 'A polished, responsive website experience created during a web development internship at Widesoftech in Nagpur. The work covered turning design ideas into clean, usable interfaces, refining layouts across screen sizes, and shipping with attention to detail in a professional setting.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
  },
];

type Project = (typeof projects)[number];

const WHATSAPP_URL = 'https://wa.me/919322558146?text=Hi%20Manthan%2C%20I%20saw%20your%20portfolio%20and%20wanted%20to%20connect.';
const GITHUB_URL = 'https://github.com/Manthanbondre88';

const navItems = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Contact', '#contact'],
];

function App() {
  const [activeRole, setActiveRole] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const stored = window.localStorage.getItem('portfolio-theme');
    return stored === 'light' ? 'light' : 'dark';
  });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const roleTimer = window.setInterval(() => {
      setActiveRole((currentRole) => (currentRole + 1) % roles.length);
    }, 3200);

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

    return () => {
      window.clearInterval(roleTimer);
      revealObserver.disconnect();
    };
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Manthan Bondre home">
          <span className="brand-mark">MB</span>
          <span className="brand-name">Manthan Bondre</span>
        </a>
        <nav className={`main-nav ${isMenuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>
        </nav>
        <div className="header-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            className="menu-toggle"
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-orb hero-orb-one" />
          <div className="hero-orb hero-orb-two" />
          <div className="hero-grid" />
          <div className="hero-topline">
            <span>Portfolio / 2026</span>
            <span className="hero-availability"><span className="status-dot" /> Open to learning &amp; building</span>
          </div>
          <div className="hero-intro">
            <p className="eyebrow">Hello, I&apos;m Manthan</p>
            <p className="hero-role"><span className="role-bracket">[</span>{roles[activeRole]}<span className="role-caret" /><span className="role-bracket">]</span></p>
          </div>
          <div className="hero-title-wrap">
            <h1 className="hero-title hero-title-solid">MANTHAN</h1>
            <h1 className="hero-title hero-title-outline">BONDRE</h1>
            <a className="hero-arrow" href="#about" aria-label="Scroll to about section">
              <ArrowDownRight size={31} strokeWidth={1.5} />
            </a>
          </div>
          <div className="hero-bottomline">
            <span className="hero-location"><MapPin size={14} /> Greater Nagpur Area, India</span>
            <span>Data / Web / AI</span>
          </div>
        </section>

        <section className="section section-light about-section" id="about">
          <div className="section-heading reveal">
            <span className="section-index">01 — About</span>
            <h2>Curious by nature.<br /><em>Builder by choice.</em></h2>
          </div>
         
          <div className="about-grid">
            <div className="portrait-column reveal reveal-delay-1">
              <div className="portrait-placeholder">
                <div className="portrait-ring" />

                <img
                  src="/manthan-portrait.png"
                  alt="Manthan - Developer Portrait"
                  className="portrait-image"
                />

                <span className="portrait-caption">Developer & Tech Enthusiast</span>
              </div>
              <span className="vertical-note">01 / 04</span>
            </div>

            <div className="about-copy reveal reveal-delay-2">
              <p className="lead-copy">I&apos;m a Computer Engineering student at GHRCEM, Nagpur, drawn to the space where technology meets useful ideas.</p>
              <p>I learn by doing: exploring new tools, building projects, participating in hackathons, and finding better ways to turn a question into something people can use.</p>
              <p>Right now, I&apos;m growing across software development, web technologies, artificial intelligence, and cloud computing — with a goal to create meaningful solutions and keep getting better at the craft.</p>
              <a className="text-link" href="#contact">Let&apos;s connect <ArrowRight size={17} /></a>
            </div>
          </div>
          <div className="stats-grid reveal reveal-delay-3">
            <div className="stat-card"><strong>01</strong><span>Year of experience</span></div>
            <div className="stat-card"><strong>03</strong><span>Projects completed</span></div>
            <div className="stat-card"><strong>15+</strong><span>Technologies explored</span></div>
            <div className="stat-card"><strong>∞</strong><span>Coffees in progress</span></div>
          </div>
        </section>

          <div className="stats-grid reveal reveal-delay-3">
            <div className="stat-card"><strong>01</strong><span>Year of experience</span></div>
            <div className="stat-card"><strong>03</strong><span>Projects completed</span></div>
            <div className="stat-card"><strong>15+</strong><span>Technologies explored</span></div>
            <div className="stat-card"><strong>∞</strong><span>Coffees in progress</span></div>
          </div>
        </section>

        <section className="section section-dark skills-section" id="skills">
          <div className="section-heading section-heading-dark reveal">
            <span className="section-index">02 — Skills</span>
            <h2>Tools for turning<br /><em>curiosity into craft.</em></h2>
          </div>
          <div className="skills-layout">
            <div className="skill-panel reveal reveal-delay-1">
              <div className="panel-label"><span><Terminal size={17} /> Technical Skills</span><span>Proficiency</span></div>
              <div className="skill-list">
                {technicalSkills.map((skill) => (
                  <div className="skill-row" key={skill.name}>
                    <div className="skill-meta"><span>{skill.name}</span><span>{skill.value}%</span></div>
                    <div className="skill-track"><span className="skill-bar-fill" style={{ '--skill-width': `${skill.value}%` } as React.CSSProperties} /></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="tool-panel reveal reveal-delay-2">
              <div className="panel-label"><span><Layers size={17} /> Tools &amp; Platforms</span><span>Toolkit</span></div>
              <div className="tool-cloud">
                {tools.map((tool, index) => <span className={`tool-pill tool-pill-${index + 1}`} key={tool}>{tool}</span>)}
              </div>
              <div className="skill-footnote"><Sparkles size={16} /> Always learning something new.</div>
            </div>
          </div>
          <div className="skill-marquee" aria-hidden="true"><span>BUILD WITH INTENT — LEARN IN PUBLIC — BUILD WITH INTENT — LEARN IN PUBLIC — </span></div>
        </section>

        <section className="section section-light experience-section" id="experience">
          <div className="section-heading reveal">
            <span className="section-index">03 — Experience</span>
            <h2>Small steps.<br /><em>Real momentum.</em></h2>
          </div>
          <div className="timeline">
            {experiences.map((experience, index) => (
              <article className={`timeline-item reveal reveal-delay-${index + 1}`} key={experience.role}>
                <div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div>
                <div className="timeline-content">
                  <div className="timeline-topline"><span>{experience.duration}</span><BriefcaseBusiness size={17} /></div>
                  <h3>{experience.role}</h3>
                  <p className="timeline-company">{experience.company}</p>
                  <ul>{experience.points.map((point) => <li key={point}><Check size={15} />{point}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-dark projects-section" id="projects">
          <div className="section-heading section-heading-dark reveal">
            <span className="section-index">04 — Selected work</span>
            <h2>Ideas, made<br /><em>visible.</em></h2>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <button
                className={`project-card project-card-${project.accent} reveal reveal-delay-${index + 1}`}
                key={project.name}
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-haspopup="dialog"
                aria-label={`View details for ${project.name}`}
              >
                <div className="project-visual">
                  <span className="project-number">{project.number}</span>
                  <div className="project-visual-grid" />
                  <div className="project-icon">{project.icon}</div>
                  <span className="project-visual-label">CASE STUDY / 0{index + 1}</span>
                </div>
                <div className="project-body">
                  <div className="project-title-row"><h3>{project.name}</h3><ArrowUpRight size={20} /></div>
                  <p>{project.description}</p>
                  <div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <div className="project-links"><a href={GITHUB_URL} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()}>GitHub <Github size={15} /></a><span>Live demo <ExternalLink size={14} /></span></div>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="section section-light education-section" id="education">
          <div className="section-heading reveal">
            <span className="section-index">05 — Education</span>
            <h2>Foundations<br /><em>for what&apos;s next.</em></h2>
          </div>
          <div className="education-card reveal reveal-delay-1">
            <div className="education-logo"><GraduationCap size={30} strokeWidth={1.5} /><span>GH</span></div>
            <div className="education-details"><span className="education-year">August 2024 — May 2025</span><h3>Diploma in Computer Engineering</h3><p>G H Raisoni College of Engineering and Management (GHRCEMN), Nagpur</p></div>
            <ArrowUpRight className="education-arrow" size={25} />
          </div>
          <div className="education-note reveal reveal-delay-2"><span>Languages</span><strong>English / Hindi</strong><span>Learning style</span><strong>Build, test, repeat.</strong></div>
        </section>

        <section className="section section-dark contact-section" id="contact">
          <div className="section-heading section-heading-dark reveal">
            <span className="section-index">06 — Contact</span>
            <h2>Have a good idea?<br /><em>Let&apos;s make it real.</em></h2>
          </div>
          <div className="contact-grid">
            <div className="contact-intro reveal reveal-delay-1">
              <p>Whether it&apos;s a project, an opportunity, or just a thoughtful conversation about technology, message me directly on WhatsApp.</p>
              <div className="social-list">
                <a href={GITHUB_URL} target="_blank" rel="noreferrer"><span><Github size={18} /> GitHub</span><ArrowUpRight size={16} /></a>
                <a href="https://www.linkedin.com/in/manthan-bondre-080902352/" target="_blank" rel="noreferrer"><span><Linkedin size={18} /> LinkedIn</span><ArrowUpRight size={16} /></a>
                <a href="#contact"><span><Twitter size={18} /> Twitter / X</span><ArrowUpRight size={16} /></a>
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer"><span><MessageCircle size={18} /> WhatsApp</span><ArrowUpRight size={16} /></a>
              </div>
            </div>
            <div className="whatsapp-card reveal reveal-delay-2">
              <p className="whatsapp-kicker">Fastest way to reach me</p>
              <h3 className="whatsapp-title">Let&apos;s chat on WhatsApp.</h3>
              <p className="whatsapp-text">No forms, no email — tap the button and it opens a direct chat with me. I usually reply the same day.</p>
              <a className="whatsapp-button" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                Chat on WhatsApp <MessageCircle size={18} />
              </a>
              <span className="whatsapp-number">+91 93225 58146</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top"><span className="brand-mark">MB</span><span className="brand-name">Manthan Bondre</span></a>
        <p>© 2026 Manthan Bondre. Made with intent.</p>
        <div className="footer-links"><a href="#about">Top</a><a href="#contact">Contact</a><a href="#top" aria-label="Back to top"><ArrowUpRight size={16} /></a></div>
      </footer>

      {selectedProject && (
        <div
          className="project-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.name} details`}
          onClick={() => setSelectedProject(null)}
        >
          <div className="project-modal" onClick={(event) => event.stopPropagation()}>
            <div className={`project-modal-visual project-card-${selectedProject.accent}`}>
              <div className="project-visual-grid" />
              <div className="project-icon">{selectedProject.icon}</div>
            </div>
            <div className="project-modal-body">
              <p className="project-modal-kicker">Case study / {selectedProject.number}</p>
              <h3>{selectedProject.name}</h3>
              <p>{selectedProject.fullDescription}</p>
              <p className="project-modal-stack-label">Tech stack</p>
              <div className="tag-row">{selectedProject.techStack.map((item) => <span key={item}>{item}</span>)}</div>
            </div>
            <button
              className="project-modal-close"
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
