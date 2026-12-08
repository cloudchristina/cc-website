import Link from 'next/link'
import type { Metadata } from 'next'
import { getAllPosts } from '@/lib/content'
import { visible } from '@/lib/drafts'
import { lifeSections, notesFor } from '@/data/life'
import Section from '@/components/Section'
import Draft from '@/components/Draft'

export const metadata: Metadata = { title: 'Life' }

export default async function LifePage() {
  const notes = await getAllPosts('notes')

  return (
    <div className="space-y-16">
      <header>
        <p className="eyebrow">Life</p>
        <h1 className="mt-2 font-serif text-4xl text-ink">Off the clock</h1>
        <p className="mt-3 max-w-prose text-body leading-relaxed">
          What I think about, where I&apos;ve been, and how I keep growing.
        </p>
        <nav aria-label="life sections" className="mt-5 flex flex-wrap gap-2">
          {lifeSections.map(s => (
            <a key={s.id} href={`#${s.id}`} className="rounded-full border border-line px-3 py-1 text-sm text-muted hover:text-ink">
              {s.name}
            </a>
          ))}
        </nav>
      </header>

      {lifeSections.map(section => {
        const entries = visible(section.entries)
        const related = notesFor(section, notes)
        return (
          <Section key={section.id} id={section.id} eyebrow="Life" title={section.name} intro={section.intro}>
            {entries.length > 0 && (
              <ul className="space-y-4">
                {entries.map((entry, i) => (
                  <li key={`${entry.title}-${i}`}>
                    <Draft todo={entry.todo}>
                      {entry.href ? (
                        <a href={entry.href} className="link-arrow" target="_blank" rel="noreferrer">{entry.title} →</a>
                      ) : (
                        <p className="text-ink">{entry.title}</p>
                      )}
                      {entry.detail && <p className="text-sm text-body">{entry.detail}</p>}
                    </Draft>
                  </li>
                ))}
              </ul>
            )}
            {related.length > 0 && (
              <div className="mt-6">
                <h3 className="mb-2 text-sm font-medium text-ink">Notes</h3>
                <ul className="space-y-1">
                  {related.map(note => (
                    <li key={note.slug}>
                      <Link href={`/notes/${note.slug}`} className="link-arrow">{note.title} →</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {entries.length === 0 && related.length === 0 && (
              <p className="text-sm text-muted">More here soon.</p>
            )}
          </Section>
        )
      })}
    </div>
  )
}
