import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Menu,
  X,
  Mail,
  Phone,
  Linkedin,
  Github,
  FileText,
  Layers3,
  GraduationCap,
  Trophy,
  CodeXml,
  Braces,
  BookOpen,
  LockKeyhole,
  ChevronDown,
  Grid2X2,
  Download,
  Network,
  FlaskConical,
  Smartphone,
  LibraryBig,
} from 'lucide-react'
import { Artwork, Portrait } from './Artwork'
import { projects, email, phone, linkedin, github, paper } from './data'
import { skillGroups, sourceUrl } from './evidence'
import { notes } from './fieldnotes'
import { Article, JournalIndex } from './Journal'
import terms from './academics.json'
import './style.css'

const pages = [
  'Home',
  'Education',
  'Academics',
  'Research',
  'Projects',
  'Achievements',
  'Blogs',
]
const route = (name) => '#/' + (name === 'Home' ? '' : name.toLowerCase())
const pageHeading = {
  education: 'Educational background',
  academics: 'Academic record',
  research: 'Research',
  projects: 'Projects',
  achievements: 'Achievements',
  blogs: 'Blogs',
}
const lastGraded = terms.filter((term) => term.gpa).at(-1)
const repoProps = { target: '_blank', rel: 'noreferrer' }
const cvUrl = './assets/Rezuan-Mustafa-Hasan-CV.pdf'

function Logo() {
  return (
    <a className="brand" href="#/" aria-label="Rezuan Hasan, home">
      <span className="logomark" aria-hidden="true">
        rh<span>.</span>
      </span>
      <span>Rezuan Hasan</span>
    </a>
  )
}

function Header({ page, onNavigate }) {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  useEffect(() => {
    setOpen(false)
  }, [page])
  function close() {
    setOpen(false)
    onNavigate()
  }
  return (
    <header className="topbar">
      <div
        className="frame masthead"
        onKeyDown={(e) => {
          if (e.key === 'Escape' && open) {
            setOpen(false)
            toggleRef.current?.focus()
          }
        }}
      >
        <div onClick={close}>
          <Logo />
        </div>
        <nav
          id="navigation"
          className={open ? 'nav open' : 'nav'}
          aria-label="Main navigation"
        >
          {pages.map((name) => (
            <a
              key={name}
              href={route(name)}
              aria-current={page === name.toLowerCase() ? 'page' : undefined}
              onClick={close}
            >
              {name}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a
            className="contact-btn"
            aria-label="Contact Rezuan by email"
            href={'mailto:' + email}
          >
            <Mail size={16} /> <span>Contact</span>
          </a>
          <button
            ref={toggleRef}
            className="menu-btn"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}

function ContactLinks({ compact = false }) {
  return (
    <nav className="contact-links" aria-label="Contact and profiles">
      <div className="contact-link-group">
        <a href={'mailto:' + email}>
          <Mail size={16} aria-hidden="true" /> {compact ? 'Email' : email}
        </a>
        <a href={'tel:' + phone}>
          <Phone size={16} aria-hidden="true" /> {compact ? 'Call' : phone}
        </a>
      </div>
      <div className="contact-link-group">
        <a href={linkedin} {...repoProps}>
          <Linkedin size={16} aria-hidden="true" /> LinkedIn
        </a>
        <a href={github} {...repoProps}>
          <Github size={16} aria-hidden="true" /> GitHub
        </a>
      </div>
    </nav>
  )
}

function Footer({ onNavigate }) {
  return (
    <footer>
      <div className="frame footer-inner">
        <a
          className="footer-credit"
          href={route('Home')}
          aria-label="Rezuan Mustafa Hasan, portfolio home"
          onClick={onNavigate}
        >
          <span className="mini-mark" aria-hidden="true">
            rh.
          </span>{' '}
          Rezuan Mustafa Hasan
        </a>
        <ContactLinks compact />
      </div>
    </footer>
  )
}

function Stats() {
  const items = [
    {
      icon: GraduationCap,
      value: lastGraded.cgpa,
      suffix: '/ 4.00',
      label: 'Cumulative GPA',
      link: '#/academics',
    },
    {
      icon: CodeXml,
      value: '400+',
      label: 'Algorithmic problems solved',
      link: '#/achievements',
    },
    {
      icon: Trophy,
      value: '2',
      label: 'Runner-up finishes',
      link: '#/achievements',
    },
  ]
  return (
    <div className="stats">
      {items.map(({ icon: Icon, value, suffix, label, link }) => (
        <a href={link} className="stat" key={label}>
          <span className="stat-icon">
            <Icon size={24} strokeWidth={1.65} />
          </span>
          <span>
            <span className="stat-value">
              {value} <small>{suffix}</small>
            </span>
            <span className="stat-label">{label}</span>
          </span>
        </a>
      ))}
    </div>
  )
}

function Tags({ values }) {
  return (
    <ul className="tags" aria-label="Technologies and topics">
      {values.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  )
}

function FeatureCard({ project, compact = false }) {
  const Icon =
    {
      'bangla-punctuation': FlaskConical,
      'jagoo-bahee': Network,
      newsbit: Smartphone,
    }[project.id] || Layers3
  return (
    <a href={'#/projects/' + project.id} className="feature-card">
      <Artwork id={project.id} />
      <div className="feature-copy">
        <p className="meta">
          <Icon size={14} /> {project.category}
        </p>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <Tags values={compact ? project.tech.slice(0, 3) : project.tech} />
      </div>
    </a>
  )
}

function Home() {
  const selectedProjects = projects.filter((project) => project.featured)
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="accent-line" /> CSE undergraduate · KUET
          </p>
          <h1>
            Rezuan
            <br />
            Mustafa Hasan<span className="period">.</span>
          </h1>
          <ul className="interests" aria-label="Areas of interest">
            {['NLP', 'ML', 'Generative AI', 'SWE', 'PhD aspirant'].map(
              (tag) => (
                <li key={tag}>{tag}</li>
              ),
            )}
          </ul>
          <p className="intro">
            I study computer science at KUET, where I work on language models
            for Bangla and build software for the web and mobile. I’m looking
            for PhD and software engineering opportunities.
          </p>
          <div className="buttons">
            <a className="btn primary" href="#/projects">
              <Layers3 size={18} /> Explore projects
            </a>
            <a className="btn secondary" href={cvUrl} download>
              <Download size={17} /> Download CV
            </a>
          </div>
          <ContactLinks />
        </div>
        <Portrait />
      </section>
      <Stats />
      <section className="home-section">
        <div className="section-head">
          <h2>Selected projects</h2>
          <a className="text-link" href="#/projects">
            <Grid2X2 size={16} /> All projects
          </a>
        </div>
        <div className="feature-grid">
          {selectedProjects.map((project) => (
            <FeatureCard key={project.id} project={project} />
          ))}
        </div>
      </section>
      <section className="home-section skill-section">
        <div className="section-head">
          <h2>Technical skills</h2>
          <a
            className="text-link"
            href="./repository-skills.csv"
            download="Rezuan-Hasan-skills.csv"
          >
            <Download size={16} /> Export CSV
          </a>
        </div>
        <p className="skills-intro">
          Explore the implementation or research notes behind each skill.
        </p>
        <div className="skill-list">
          {Array.from(skillGroups, ([name, values]) => (
            <div className="skill-row" key={name}>
              <h3>{name}</h3>
              <ul className="tags skill-evidence">
                {values.map(({ name: skill, id, path, revision }) => (
                  <li key={skill}>
                    <a
                      href={
                        id === 'bangla-preference'
                          ? '#/blogs/' + id
                          : sourceUrl(id, path, revision)
                      }
                      {...(id === 'bangla-preference' ? {} : repoProps)}
                    >
                      {skill}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="resume-skills">
          See my{' '}
          <a href={cvUrl} {...repoProps}>
            CV
          </a>{' '}
          for more on my technical background.
        </p>
      </section>
    </>
  )
}

function Breadcrumb({ current, parent }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <a href="#/">Home</a>
      <span>/</span>
      {parent && (
        <>
          <a href={route(parent)}>{parent}</a>
          <span>/</span>
        </>
      )}
      <span aria-current="page">{current}</span>
    </nav>
  )
}

function PageIntro({ name, children }) {
  return (
    <div className="page-intro">
      <Breadcrumb current={name} />
      <h1>
        {name}
        <span className="period">.</span>
      </h1>
      {children && <p>{children}</p>}
    </div>
  )
}

function Education() {
  return (
    <>
      <PageIntro name="Educational background">
        My education in Bangladesh, from secondary school to computer science
        and engineering at KUET.
      </PageIntro>
      <div className="edu-list">
        <article className="edu-entry">
          <div className="edu-icon">
            <GraduationCap />
          </div>
          <div>
            <p className="meta">Undergraduate · In progress</p>
            <h2>Khulna University of Engineering &amp; Technology</h2>
            <p>Computer Science and Engineering</p>
            <a href="#/academics" className="text-link">
              <BookOpen size={16} /> View academic record
            </a>
          </div>
          <div className="edu-grade">
            <strong>3.50</strong>
            <span>CGPA / 4.00</span>
          </div>
        </article>
        {[
          [
            '2021',
            'Government Science College',
            'Higher Secondary Certificate (HSC)',
          ],
          [
            '2019',
            'Ideal School and College',
            'Secondary School Certificate (SSC)',
          ],
        ].map(([year, name, degree]) => (
          <article className="edu-entry" key={year}>
            <div className="edu-icon muted">
              <LibraryBig />
            </div>
            <div>
              <p className="meta">{year}</p>
              <h2>{name}</h2>
              <p>{degree}</p>
            </div>
            <div className="edu-grade">
              <strong>5.00</strong>
              <span>GPA / 5.00</span>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}

function Academics() {
  return (
    <>
      <PageIntro name="Academic record">
        Computer Science and Engineering coursework at KUET. The latest posted
        results cover third year, second term.
      </PageIntro>
      <div className="record-summary">
        {[
          [lastGraded.cgpa, 'Cumulative GPA (4.00 scale)'],
          [lastGraded.completed, 'Credits completed'],
          [lastGraded.gpa, 'Latest term GPA (4.00 scale)'],
        ].map(([n, l]) => (
          <div key={l}>
            <strong>{n}</strong>
            <span>{l}</span>
          </div>
        ))}
      </div>
      <h2 className="subhead">Coursework by term</h2>
      <div className="terms">
        {[...terms].reverse().map((term, i) => (
          <details className="term" key={term.name} open={i === 0}>
            <summary>
              <span>
                <strong>{term.name}</strong>
                <small>
                  {term.courses.length} courses · {term.registered} credits
                </small>
              </span>
              <span className="term-gpa">
                {term.gpa ? 'GPA ' + term.gpa : 'Awaiting grades'}
              </span>
              <ChevronDown size={18} />
            </summary>
            <div className="term-content">
              <p className="term-period">{term.period}</p>
              <table>
                <caption className="sr-only">
                  {term.name} courses and grades
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Course</th>
                    <th scope="col">Title</th>
                    <th scope="col">Credits</th>
                    <th scope="col">Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {term.courses.map(([code, name, credits, grade]) => (
                    <tr key={code}>
                      <td>{code}</td>
                      <td>{name}</td>
                      <td>{credits}</td>
                      <td>{grade || 'Pending'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        ))}
      </div>
      <p className="source-note">
        Source · Unofficial KUET academic record, exported 29 November 2026.
      </p>
    </>
  )
}

function Research() {
  return (
    <>
      <PageIntro name="Research">
        My research spans Bangla language technology and the design of
        distributed systems.
      </PageIntro>
      <article className="paper-panel">
        <div className="paper-icon">
          <BookOpen size={36} strokeWidth={1.5} />
        </div>
        <div>
          <p className="meta">ICCIT 2026 · Camera-ready manuscript</p>
          <h2>Islands of Reach</h2>
          <p className="paper-subtitle">
            A Censorship-Resistant Federated Forum for National Internet
            Blackouts
          </p>
          <p className="authors">
            Tasmir Hossain Zihad, Sarwad Hasan Siddiqui, and{' '}
            <strong>Rezuan Mustafa Hasan</strong>
          </p>
          <p>
            We tested how forum servers share signed posts when a network is
            partially disconnected. Using Jagoo Bahee, we measured delivery
            across direct and relayed routes in a controlled Docker testbed.
          </p>
          <div className="buttons">
            <a className="btn primary" href={paper} {...repoProps}>
              <FileText size={16} /> Read manuscript
            </a>
            <a className="btn secondary" href="#/projects/jagoo-bahee">
              Project details
            </a>
          </div>
        </div>
      </article>
      <h2 className="subhead">Research notes</h2>
      <div className="research-notes">
        {notes
          .filter((n) => n.kind === 'Research')
          .map((note) => (
            <a key={note.id} href={'#/blogs/' + note.id}>
              <BookOpen size={17} />
              <span>{note.title}</span>
            </a>
          ))}
      </div>
      <h2 className="subhead">Language technology</h2>
      <div className="feature-grid">
        {[projects[0], projects.find((p) => p.private)].map((project) => (
          <FeatureCard key={project.id} project={project} />
        ))}
      </div>
    </>
  )
}

function Projects() {
  const [filter, setFilter] = useState('All')
  const displayed = projects.filter(
    (p) =>
      filter === 'All' ||
      (filter === 'ML & NLP'
        ? p.category === 'ML & NLP'
        : p.category !== 'ML & NLP'),
  )
  return (
    <>
      <PageIntro name="Projects">
        Research prototypes, full-stack applications, and systems projects.
      </PageIntro>
      <div className="filter-bar" aria-label="Filter projects">
        {['All', 'ML & NLP', 'Software engineering'].map((f) => (
          <button
            key={f}
            aria-pressed={f === filter}
            className={f === filter ? 'selected' : ''}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
        <span className="result-count" aria-live="polite">
          {displayed.length} projects
        </span>
      </div>
      <div className="feature-grid all-projects">
        {displayed.map((p) => (
          <FeatureCard project={p} key={p.id} compact />
        ))}
      </div>
    </>
  )
}

function ProjectDetail({ project }) {
  const note = notes.find((n) => n.id === project.id)
  return (
    <>
      <Breadcrumb current={project.name} parent="Projects" />
      <div className="project-detail illustrated">
        <div>
          <p className="eyebrow">
            <span className="accent-line" />
            {project.category}
          </p>
          <h1>
            {project.name}
            <span className="period">.</span>
          </h1>
          <p className="detail-lead">{project.description}</p>
          {project.detail && <p className="detail-body">{project.detail}</p>}
          <Tags values={project.tech} />
          <div className="buttons">
            {project.repo ? (
              <a className="btn primary" href={project.repo} {...repoProps}>
                <Github size={17} /> GitHub repository
              </a>
            ) : (
              <span className="private">
                <LockKeyhole size={15} /> Private repository
              </span>
            )}
            {project.additional && (
              <a
                className="btn secondary"
                href={project.additional.url}
                {...repoProps}
              >
                {project.additional.label}
              </a>
            )}
          </div>
        </div>
        <Artwork id={project.id} />
      </div>
      {note && (
        <div className="related-note">
          <p className="meta">
            <BookOpen size={15} />
            {note.kind} article
          </p>
          <h2>
            <a href={'#/blogs/' + note.id}>{note.title}</a>
          </h2>
          <p>{note.summary}</p>
          <a className="text-link" href={'#/blogs/' + note.id}>
            Read article
          </a>
        </div>
      )}
      <a className="text-link back-projects" href="#/projects">
        <Grid2X2 size={16} /> All projects
      </a>
    </>
  )
}

function Achievements() {
  return (
    <>
      <PageIntro name="Achievements">
        Competition results and milestones in algorithmic problem-solving.
      </PageIntro>
      <div className="edu-list">
        {[
          [
            Trophy,
            '1st runner-up · 2026',
            'July Revolutionary Alliance Hackathon',
            'Crisis Tech Track',
          ],
          [
            Trophy,
            '1st runner-up',
            'UFTB Robofusion 1.0 Techathon',
            'Techathon competition',
          ],
          [
            Braces,
            'Competitive programming',
            '400+ algorithmic problems solved',
            'Solved in C++ across Codeforces, LeetCode, and HackerRank.',
          ],
        ].map(([Icon, label, title, description]) => (
          <article className="edu-entry" key={title}>
            <div className="edu-icon">
              <Icon />
            </div>
            <div>
              <p className="meta">{label}</p>
              <h2>{title}</h2>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}

function Blogs() {
  return <JournalIndex PageIntro={PageIntro} />
}

function currentRoute() {
  return window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean)
}

function App() {
  const [path, setPath] = useState(currentRoute)
  const main = useRef(null)
  useEffect(() => {
    const change = () => {
      setPath(currentRoute())
      window.scrollTo({ top: 0, behavior: 'instant' })
      main.current?.focus({ preventScroll: true })
    }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  const page = path[0] || 'home'
  const project =
    page === 'projects' && path[1]
      ? projects.find((p) => p.id === path[1])
      : null
  const note =
    page === 'blogs' && path[1] ? notes.find((n) => n.id === path[1]) : null
  const title = note?.title || project?.name || pageHeading[page] || 'Portfolio'
  useEffect(() => {
    document.title = title + ' | Rezuan Mustafa Hasan'
  }, [title])
  const routes = {
    home: Home,
    education: Education,
    academics: Academics,
    research: Research,
    projects: Projects,
    achievements: Achievements,
    blogs: Blogs,
  }
  const Page = routes[page] || Home
  function onNavigate() {
    if (page === 'home') window.scrollTo(0, 0)
  }
  return (
    <>
      <a
        className="skip"
        href="#main-content"
        onClick={(e) => {
          e.preventDefault()
          main.current?.focus()
        }}
      >
        Skip to content
      </a>
      <Header page={page} onNavigate={onNavigate} />
      <main
        ref={main}
        tabIndex="-1"
        id="main-content"
        className={'frame ' + (page === 'home' ? 'home' : 'inner-page')}
        key={page}
      >
        {project ? (
          <ProjectDetail project={project} />
        ) : note ? (
          <Article note={note} Breadcrumb={Breadcrumb} />
        ) : (
          <Page />
        )}
      </main>
      <Footer onNavigate={onNavigate} />
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
