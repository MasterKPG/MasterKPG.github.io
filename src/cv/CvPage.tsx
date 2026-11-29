import type { ReactNode } from 'react'
import { useLang } from '@/lib/i18n'
import { COPY } from '@/lib/content'
import { LangSwitch, RichText } from '@/lib/ui'
import { CV, type CvEntry } from './cv-data'

/* One long A4 sheet set like latex/cv_*.tex: same width, margins and sizes, so the PDF reads as
   this page cut into pages. */

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

/** The \entry macro: bold title, then the place in italics with the dates flush right. */
function Entry({ e }: { e: CvEntry }) {
  const { t } = useLang()
  return (
    <div className="cv-entry">
      <p>
        <b>
          <RichText value={e.title} />
        </b>
      </p>
      <p className="cv-line">
        <i>
          <RichText value={e.org} />
        </i>
        {t(e.date) && <span>{t(e.date)}</span>}
      </p>
      {e.bullets && (
        <ul>
          {e.bullets.map((b, i) => (
            <li key={i}>
              <RichText value={b} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export function CvPage() {
  const { t, lang } = useLang()
  const sep = lang === 'fr' ? ' : ' : ': '

  return (
    <>
      <nav className="bar cv-bar">
        <a className="btn" href="../">
          {t(COPY.portfolio)}
        </a>
        <span>
          <LangSwitch />
          <a className="btn" href={`../${CV.pdf[lang]}`} download>
            {t(COPY.pdf)}
          </a>
        </span>
      </nav>

      <article className="sheet" lang={lang}>
        <header className="cv-head">
          <h1>{CV.name}</h1>
          <p className="cv-headline">{t(CV.headline)}</p>
          {CV.contact.map((line) => (
            <p key={line[0].label}>
              {line.map((c, i) => (
                <span key={c.label}>
                  {i > 0 && <span className="dot"> · </span>}
                  {c.href ? (
                    <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                      {c.label}
                    </a>
                  ) : (
                    c.label
                  )}
                </span>
              ))}
            </p>
          ))}
        </header>

        <Section title={t(CV.sections.summary)}>
          <p>{t(CV.summary)}</p>
        </Section>

        <Section title={t(CV.sections.education)}>
          {CV.education.map((e, i) => (
            <Entry key={i} e={e} />
          ))}
        </Section>

        <Section title={t(CV.sections.experience)}>
          {CV.experience.map((e, i) => (
            <Entry key={i} e={e} />
          ))}
        </Section>

        <Section title={t(CV.sections.projects)}>
          {CV.projects.map((e, i) => (
            <Entry key={i} e={e} />
          ))}
        </Section>

        <Section title={t(CV.sections.skills)}>
          <dl className="cv-skills">
            {CV.skills.map((s) => (
              <div key={s.label.en}>
                <dt>{t(s.label)}</dt>
                <dd>{t(s.value)}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title={t(CV.sections.languages)}>
          <p>
            <b>{t(CV.languages.label)}</b>
            {sep}
            {t(CV.languages.value)}
          </p>
          <p>
            <b>{t(CV.interests.label)}</b>
            {sep}
            {t(CV.interests.value)}
          </p>
        </Section>
      </article>
    </>
  )
}
