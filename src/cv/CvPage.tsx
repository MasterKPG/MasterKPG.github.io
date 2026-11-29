import type { ReactNode } from 'react'
import { useLang } from '@/lib/i18n'
import { COPY } from '@/lib/content'
import { EntryHead, LangSwitch, RichText } from '@/lib/ui'
import { CV, type CvEntry } from './cv-data'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function Entry({ e }: { e: CvEntry }) {
  const { t } = useLang()
  return (
    <div className="entry">
      <EntryHead title={<RichText value={e.title} />} date={t(e.date)} sub={<RichText value={e.org} />} />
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
      <nav className="bar">
        <a href="../">{t(COPY.portfolio)}</a>
        <span>
          <a href={`../${CV.pdf[lang]}`} download>
            {t(COPY.pdf)}
          </a>{' '}
          · <LangSwitch />
        </span>
      </nav>

      <header className="title">
        <h1>{CV.name}</h1>
        <p className="large">{t(CV.headline)}</p>
        {CV.contact.map((line) => (
          <p key={line[0].label}>
            {line.map((c, i) => (
              <span key={c.label}>
                {i > 0 && ' · '}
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

      <main>
        <Section title={t(CV.sections.summary)}>
          <p className="justify">{t(CV.summary)}</p>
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
          <dl>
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
      </main>
    </>
  )
}
