import { useEffect } from 'react'
import { LangProvider, useLang } from '@/lib/i18n'
import { COPY, CONTACT, PROJECTS, type Project } from '@/lib/content'
import { A, EntryHead, LangSwitch, More, RichText, list } from '@/lib/ui'
import { CV, type CvEntry } from '@/cv/cv-data'

function ProjectEntry({ p }: { p: Project }) {
  const { t } = useLang()
  const status = p.inProgress ? t(COPY.inProgress) : ''
  const date = p.period ? [t(p.period), status].filter(Boolean).join(', ') : status.charAt(0).toUpperCase() + status.slice(1)

  return (
    <article id={`project-${p.id}`} className="entry">
      <EntryHead title={t(p.title)} date={date} sub={list(t, p.tags)} />
      {p.note && (
        <p>
          <RichText value={p.note} />
        </p>
      )}
      <More>
        <p>{t(p.description)}</p>
        {p.video ? (
          <video src={p.video} poster={p.cover} controls preload="none" />
        ) : (
          p.cover && <img src={p.cover} alt="" loading="lazy" />
        )}
        {p.links && (
          <p>
            {p.links.map((l, i) => (
              <span key={l.href}>
                {i > 0 && ' · '}
                <A href={l.href}>{t(l.label)}</A>
              </span>
            ))}
          </p>
        )}
      </More>
    </article>
  )
}

/** A CV entry. One whose title links to a project shows no details: the project has them. */
function CvRow({ e }: { e: CvEntry }) {
  const { t } = useLang()
  const linksProject = Array.isArray(e.title) && e.title.some((s) => 'href' in s && s.href.includes('#project-'))
  return (
    <div className="entry">
      <EntryHead title={<RichText value={e.title} />} date={t(e.date)} sub={<RichText value={e.org} />} />
      {e.bullets && !linksProject && (
        <More>
          <ul>
            {e.bullets.map((b, i) => (
              <li key={i}>
                <RichText value={b} />
              </li>
            ))}
          </ul>
        </More>
      )}
    </div>
  )
}

function Page() {
  const { t } = useLang()

  // #project-<id> opens that project's details (the CV links here).
  useEffect(() => {
    const open = () => {
      const el = window.location.hash.startsWith('#project-') && document.getElementById(window.location.hash.slice(1))
      if (!el) return
      el.querySelector('details')?.setAttribute('open', '')
      el.scrollIntoView()
    }
    open()
    window.addEventListener('hashchange', open)
    return () => window.removeEventListener('hashchange', open)
  }, [])

  return (
    <div className="page">
      <nav className="bar">
        <LangSwitch />
      </nav>

      <header className="title">
        <h1>{CV.name}</h1>
        <p className="large">{t(COPY.role)}</p>
        <p>
          <A href={`mailto:${CONTACT.email}`}>{CONTACT.email}</A> · <A href={CONTACT.github}>GitHub</A> ·{' '}
          <A href={CONTACT.linkedin}>LinkedIn</A> · <a href="cv/">{t(COPY.cv)}</a>
        </p>
      </header>

      <main>
        <section id="projects">
          <h2>{t(COPY.projects)}</h2>
          <div className="grid">
            {PROJECTS.map((p) => (
              <ProjectEntry key={p.id} p={p} />
            ))}
          </div>
        </section>

        <section id="experience">
          <h2>{t(COPY.experience)}</h2>
          <div className="stack">
            {CV.experience.map((e, i) => (
              <CvRow key={i} e={e} />
            ))}
          </div>
        </section>

        <section id="education">
          <h2>{t(COPY.education)}</h2>
          <div className="stack">
            {CV.education.map((e, i) => (
              <CvRow key={i} e={e} />
            ))}
          </div>
        </section>

        <section id="skills">
          <h2>{t(COPY.skills)}</h2>
          <dl className="grid">
            {[...CV.skills, CV.languages].map((s) => (
              <div key={s.label.en}>
                <dt>{t(s.label)}</dt>
                <dd>{t(s.value)}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  )
}
