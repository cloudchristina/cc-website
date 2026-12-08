import Link from 'next/link'
import type { Metadata } from 'next'
import { getAllPosts } from '@/lib/content'
import { visible } from '@/lib/drafts'
import { pillars, evidenceFor, type Item } from '@/data/skills'
import Section from '@/components/Section'
import Draft from '@/components/Draft'

export const metadata: Metadata = { title: 'Work' }

function ItemList({ items, className }: { items: Item[]; className: string }) {
  const shown = visible(items)
  if (shown.length === 0) return null
  return (
    <ul className={className}>
      {shown.map(item => (
        <li key={item.text}>
          <Draft todo={item.todo}>{item.text}</Draft>
        </li>
      ))}
    </ul>
  )
}

export default async function WorkPage() {
  const [writing, projects] = await Promise.all([getAllPosts('writing'), getAllPosts('projects')])

  return (
    <div className="space-y-16">
      <header>
        <p className="eyebrow">Work</p>
        <h1 className="mt-2 font-serif text-4xl text-ink">What I work on</h1>
        <p className="mt-3 max-w-prose text-body leading-relaxed">
          Four areas I go deep on. Each one links to the writing and projects that show the work.
        </p>
        <nav aria-label="pillars" className="mt-5 flex flex-wrap gap-2">
          {pillars.map(p => (
            <a key={p.id} href={`#${p.id}`} className="rounded-full border border-line px-3 py-1 text-sm text-muted hover:text-ink">
              {p.name}
            </a>
          ))}
        </nav>
      </header>

      {pillars.map(pillar => {
        const evidence = evidenceFor(pillar, writing)
        return (
          <Section key={pillar.id} id={pillar.id} eyebrow="Pillar" title={pillar.name} intro={pillar.summary}>
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="mb-2 text-sm font-medium text-ink">What I do</h3>
                <ItemList items={pillar.whatIDo} className="list-disc space-y-2 pl-5 text-body" />
              </div>
              <div>
                <h3 className="mb-2 text-sm font-medium text-ink">Tools</h3>
                <ItemList items={pillar.tools} className="flex flex-wrap gap-2 font-mono text-xs text-muted [&>li]:rounded [&>li]:border [&>li]:border-line [&>li]:px-2 [&>li]:py-1" />
              </div>
            </div>
            <div className="mt-6">
              <h3 className="mb-2 text-sm font-medium text-ink">Evidence</h3>
              {evidence.length > 0 ? (
                <ul className="space-y-1">
                  {evidence.map(post => (
                    <li key={post.slug}>
                      <Link href={`/blogs/${post.slug}`} className="link-arrow">{post.title} →</Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted">Writing on this is coming.</p>
              )}
            </div>
          </Section>
        )
      })}

      <Section id="projects" eyebrow="Projects" title="Things I've built">
        {projects.length > 0 ? (
          <ul className="space-y-4">
            {projects.map(p => (
              <li key={p.slug}>
                {p.link ? (
                  <a href={p.link} className="link-arrow" target="_blank" rel="noreferrer">{p.title} →</a>
                ) : (
                  <span className="text-ink">{p.title}</span>
                )}
                <p className="text-sm text-body">{p.description}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted">Projects are on the way.</p>
        )}
      </Section>
    </div>
  )
}
