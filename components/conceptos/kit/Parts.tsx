import Image from 'next/image'
import Link from 'next/link'
import { common, concepts, type ConceptCopy, type ConceptId } from '@/data/conceptos'
import s from './kit.module.css'

const ids = Object.keys(concepts) as ConceptId[]

/** `orbit`: luz que recorre la O por fuera. Vive junto al logotipo, no dentro de él. */
export function BrandMark({ className, orbit }: { className?: string; orbit?: boolean }) {
  return (
    <div data-el="mark" className={`${s.mark} ${className ?? ''}`}>
      <Image
        src="/nextflow-brand.png"
        alt="NextFlow"
        width={815}
        height={204}
        sizes="(max-width: 820px) 100vw, 815px"
        priority
      />
      {orbit && <i className={s.orbit} aria-hidden="true" />}
    </div>
  )
}

export function Intro({ copy, className }: { copy: ConceptCopy; className?: string }) {
  return (
    <div data-el="intro" className={`${s.intro} ${className ?? ''}`}>
      <div className={s.headline}>
        <h1>{copy.title}</h1>
        <p>{copy.lead}</p>
      </div>
      <div className={s.actions}>
        <Link prefetch={false} className={s.primary} href={common.contact.href}>{common.contact.label}</Link>
        <Link prefetch={false} className={s.secondary} href={common.work.href}>{common.work.label}</Link>
      </div>
      <a className={s.cue} href="#demo">
        <i aria-hidden="true" />
        {common.cue}
      </a>
    </div>
  )
}

export function Captions({ copy }: { copy: ConceptCopy }) {
  return (
    <div className={s.captions}>
      {copy.captions.map((c) => (
        <p key={c.text} data-from={c.from} data-to={c.to}>{c.text}</p>
      ))}
    </div>
  )
}

export function DemoHead({ copy }: { copy: ConceptCopy }) {
  return (
    <header className={s.demoHead}>
      <div>
        <h2>{copy.demoTitle}</h2>
        <p>{copy.demoLead}</p>
      </div>
      <span>{common.demoTag}</span>
    </header>
  )
}

export function ConceptFrame({ id, children }: { id: ConceptId; children: React.ReactNode }) {
  return (
    <main>
      <nav className={s.bar} aria-label="Conceptos">
        {ids.map((c) => (
          <Link prefetch={false} key={c} href={`/conceptos/${c}`} aria-current={c === id ? 'page' : undefined} aria-label={`Concepto ${c.toUpperCase()}: ${concepts[c].name}`}>
            {c.toUpperCase()}
          </Link>
        ))}
      </nav>
      {children}
      <section className={s.exit} aria-labelledby="exit-title">
        <h2 id="exit-title">{common.exitTitle}</h2>
        <p>{common.exitLead}</p>
        <div className={s.actions}>
          <Link prefetch={false} className={s.primary} href={common.contact.href}>{common.contact.label}</Link>
          <Link prefetch={false} className={s.secondary} href="/conceptos">Comparar conceptos</Link>
        </div>
      </section>
    </main>
  )
}
