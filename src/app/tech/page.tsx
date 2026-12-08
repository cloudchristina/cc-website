import Link from 'next/link'
import type { Metadata } from 'next'
import { getAllPosts } from '@/lib/content'
import { visible } from '@/lib/drafts'
import { pillars, evidenceFor } from '@/data/skills'
import PillarIcon from '@/components/PillarIcon'
import { formatDate } from '@/components/PostCard'

export const metadata: Metadata = { title: 'Tech' }

function Check() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden className="mt-1 h-4 w-4 shrink-0 text-accent">
      <path
        fillRule="evenodd"
        d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.5 7.57a1 1 0 0 1-1.42 0l-3.5-3.53a1 1 0 1 1 1.42-1.408l2.79 2.814 6.79-6.854a1 1 0 0 1 1.414-.006Z"
        clipRule="evenodd"
      />
    </svg>
  )
}

export default async function TechPage() {
  const [blogs, projects] = await Promise.all([getAllPosts('writing'), getAllPosts('projects')])

  return (
    <div className="space-y-12">
      <header>
        <p className="eyebrow">Tech</p>
        <h1 className="mt-2 font-serif text-4xl text-ink">What I work on</h1>
        <p className="mt-3 max-w-prose leading-relaxed text-body">
          Four areas I specialise in, each with the blogs that show the work.
        </p>
      </header>

      {/* ── Jump to ── */}
      <nav aria-label="Tech areas" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {pillars.map(p => (
          <a
            key={p.id}
            href={`#${p.id}`}
            className="card flex flex-col items-center gap-2 px-3 py-4 text-center transition-colors hover:border-ink/30"
          >
            <PillarIcon pillar={p} />
            <span className="text-sm font-medium text-ink">{p.name}</span>
          </a>
        ))}
      </nav>

      {/* ── Areas ── */}
      {pillars.map(pillar => {
        const whatIDo = visible(pillar.whatIDo)
        const tools = visible(pillar.tools)
        const evidence = evidenceFor(pillar, blogs)
        return (
          <section key={pillar.id} id={pillar.id} className="card scroll-mt-24 overflow-hidden">
            <div className="flex items-start gap-4 border-b border-line bg-paper/60 p-6">
              <PillarIcon pillar={pillar} size="lg" />
              <div>
                <h2 className="font-serif text-2xl text-ink">{pillar.name}</h2>
                <p className="mt-1 leading-relaxed text-body">{pillar.summary}</p>
              </div>
            </div>

            <div className="space-y-6 p-6">
              {whatIDo.length > 0 && (
                <div>
                  <h3 className="eyebrow mb-3">What I do</h3>
                  <ul className="space-y-2">
                    {whatIDo.map(item => (
                      <li key={item.text} className="flex gap-2.5 text-ink">
                        <Check />
                        {item.text}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {tools.length > 0 && (
                <div>
                  <h3 className="eyebrow mb-3">Tools</h3>
                  <ul className="flex flex-wrap gap-2">
                    {tools.map(t => (
                      <li key={t.text} className="chip font-mono">{t.text}</li>
                    ))}
                  </ul>
                </div>
              )}

              {evidence.length > 0 && (
                <div>
                  <h3 className="eyebrow mb-3">From the blog</h3>
                  <ul className="space-y-2">
                    {evidence.map(post => (
                      <li key={post.slug}>
                        <Link
                          href={`/blogs/${post.slug}`}
                          className="group flex items-baseline justify-between gap-4 rounded-xl border border-line px-4 py-3 transition-colors hover:border-accent/60 hover:bg-accent-soft/40"
                        >
                          <span className="text-ink group-hover:text-accent">{post.title}</span>
                          <time className="shrink-0 font-mono text-xs text-muted">{formatDate(post.date)}</time>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )
      })}

      {/* ── Projects (only when there are published ones) ── */}
      {projects.length > 0 && (
        <section id="projects" className="scroll-mt-24">
          <p className="eyebrow">Projects</p>
          <h2 className="mt-1 mb-5 font-serif text-2xl text-ink">Things I&apos;ve built</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {projects.map(p => (
              <li key={p.slug} className="card p-5">
                {p.link ? (
                  <a href={p.link} className="font-medium text-ink hover:text-accent" target="_blank" rel="noreferrer">
                    {p.title} ↗
                  </a>
                ) : (
                  <span className="font-medium text-ink">{p.title}</span>
                )}
                <p className="mt-1 text-sm text-body">{p.description}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
