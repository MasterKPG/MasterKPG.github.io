import type { ReactNode } from 'react'
import { useLang, type Term } from './i18n'
import type { Rich } from '@/cv/cv-data'
import { COPY } from './content'

const external = (href: string) => (href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})

/** Plain text, or segments where some are links. */
export function RichText({ value }: { value: Rich }) {
  const { t } = useLang()
  if (!Array.isArray(value)) return <>{t(value)}</>
  return (
    <>
      {value.map((seg, i) =>
        'href' in seg ? (
          <a key={i} href={seg.href} {...external(seg.href)}>
            {t(seg.text)}
          </a>
        ) : (
          <span key={i}>{t(seg)}</span>
        ),
      )}
    </>
  )
}

export function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} {...external(href)}>
      {children}
    </a>
  )
}

/** EN / FR switch: one button, the current language in bold. */
export function LangSwitch() {
  const { lang, toggle, t } = useLang()
  return (
    <button type="button" className="lang" onClick={toggle} aria-label={`${t(COPY.language)}: ${lang === 'en' ? 'English' : 'Français'}`}>
      {lang === 'en' ? <b>EN</b> : 'EN'} / {lang === 'fr' ? <b>FR</b> : 'FR'}
    </button>
  )
}

/** A folded block behind a small button. */
export function More({ children }: { children: ReactNode }) {
  const { t } = useLang()
  return (
    <details>
      <summary>
        <span className="when-closed">{t(COPY.details)}</span>
        <span className="when-open">{t(COPY.hide)}</span>
      </summary>
      <div className="more">{children}</div>
    </details>
  )
}

/** The \entry macro: bold title with the date flush right, then an italic line. */
export function EntryHead({ title, date, sub }: { title: ReactNode; date?: string; sub?: ReactNode }) {
  return (
    <>
      <div className="entry-head">
        <h3>{title}</h3>
        {date && <span>{date}</span>}
      </div>
      {sub && (
        <p>
          <i>{sub}</i>
        </p>
      )}
    </>
  )
}

export const list = (t: (x: Term) => string, items: Term[]) => items.map(t).join(', ')
