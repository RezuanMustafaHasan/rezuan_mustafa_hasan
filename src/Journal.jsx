import { useState } from 'react'
import {
  BookOpen,
  FileText,
  Image as ImageIcon,
  Layers3,
  LockKeyhole,
} from 'lucide-react'
import { figures, notes } from './fieldnotes'
import { projects } from './data'
import { sourceUrl } from './evidence'
import { Artwork } from './Artwork'

const media = (name) => './assets/projects/' + name
const external = { target: '_blank', rel: 'noreferrer' }

function SourceLink({ id, path, children }) {
  return id === 'bangla-preference' ? (
    <span className="private-source">
      <LockKeyhole size={13} /> {children} <small>Private repository</small>
    </span>
  ) : (
    <a {...external} href={sourceUrl(id, path)}>
      {children}
    </a>
  )
}

function ArticleFigure({ name }) {
  const [file, caption, repo, path] = figures[name]
  return (
    <figure className={'article-figure figure-' + name}>
      <a
        className="figure-image"
        href={media(file)}
        {...external}
        aria-label={'Open full-size figure. ' + caption}
      >
        <img src={media(file)} loading="lazy" alt={caption} />
      </a>
      <figcaption>
        <p>{caption}</p>
        <span>
          <a href={media(file)} {...external}>
            <ImageIcon size={13} /> Full size
          </a>
          <SourceLink id={repo} path={path}>
            Figure source
          </SourceLink>
        </span>
      </figcaption>
    </figure>
  )
}

export function JournalIndex({ PageIntro }) {
  const [kind, setKind] = useState('All')
  const displayed =
    kind === 'All' ? notes : notes.filter((note) => note.kind === kind)
  return (
    <>
      <PageIntro name="Blogs">
        Research notes and engineering walkthroughs from my projects, with
        figures, measurements, and links to the implementation.
      </PageIntro>
      <div className="filter-bar" aria-label="Article categories">
        {['All', 'Research', 'Engineering'].map((item) => (
          <button
            key={item}
            aria-pressed={item === kind}
            className={item === kind ? 'selected' : ''}
            onClick={() => setKind(item)}
          >
            {item}
          </button>
        ))}
        <span className="result-count" aria-live="polite">
          {displayed.length} articles
        </span>
      </div>
      <div className="journal-grid">
        {displayed.map((note) => (
          <a
            key={note.id}
            href={'#/blogs/' + note.id}
            className="feature-card journal-card"
          >
            <Artwork id={note.id} />
            <div className="feature-copy">
              <p className="meta">
                <BookOpen size={14} />
                {note.kind}
              </p>
              <h2>{note.title}</h2>
              <p>{note.summary}</p>
            </div>
          </a>
        ))}
      </div>
    </>
  )
}

export function Article({ note, Breadcrumb }) {
  const project = projects.find((p) => p.id === note.id)
  return (
    <>
      <Breadcrumb current={project.name} parent="Blogs" />
      <article className="article-layout">
        <header className="article-heading">
          <p className="eyebrow">
            <span className="accent-line" />
            {note.kind} · {project.name}
          </p>
          <h1>{note.title}</h1>
          <p className="detail-lead">{note.summary}</p>
        </header>
        <div className="article-body">
          {note.sections.map(([heading, body, figure]) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <p>{body}</p>
              {figure && <ArticleFigure name={figure} />}
            </section>
          ))}
        </div>
        <aside className="article-sources">
          <h2>
            <FileText size={18} /> Sources
          </h2>
          <ul>
            {note.sources.map(([label, path, id]) => (
              <li key={label}>
                <SourceLink id={id || note.id} path={path}>
                  {label}
                </SourceLink>
              </li>
            ))}
          </ul>
          <a className="btn secondary" href={'#/projects/' + note.id}>
            <Layers3 size={15} /> View project
          </a>
        </aside>
      </article>
    </>
  )
}
