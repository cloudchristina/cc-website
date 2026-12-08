import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { profile } from '@/data/profile'
import Section from '@/components/Section'
import SocialLinks from '@/components/SocialLinks'

export const metadata: Metadata = { title: 'About' }

const textLink = 'text-ink underline decoration-line underline-offset-4 hover:decoration-ink'

export default function AboutPage() {
  return (
    <div className="space-y-16">
      {/* ── Who ── */}
      <header className="flex items-center gap-6">
        <Image
          src="/profile.jpeg"
          alt={profile.name}
          width={96}
          height={96}
          className="h-24 w-24 shrink-0 rounded-full object-cover ring-1 ring-line"
        />
        <div>
          <p className="eyebrow">About</p>
          <h1 className="mt-2 font-serif text-4xl text-ink">{profile.name}</h1>
          <p className="mt-1 text-body">{profile.role} · {profile.tagline}</p>
        </div>
      </header>

      {/* ── At a glance ── */}
      <dl className="card divide-y divide-line">
        {profile.glance.map(({ label, value }) => (
          <div key={label} className="grid gap-1 px-5 py-3 sm:grid-cols-[9rem_1fr] sm:gap-4">
            <dt className="eyebrow sm:pt-1">{label}</dt>
            <dd className="text-ink">{value}</dd>
          </div>
        ))}
      </dl>

      {/* ── Story ── */}
      <Section eyebrow="Story" title="How I got here">
        <div className="max-w-prose space-y-4 leading-relaxed text-body">
          <p>
            Before tech, I spent seven years as a Cardiac ICU registered nurse. That shaped how I build: calm under
            pressure, rigorous about reliability, and focused on the people who depend on the systems.
          </p>
          <p>
            After five years in DevOps, I now build cloud platforms and agentic solutions as a Senior Cloud Consultant
            at Mantel. I have a builder&apos;s mindset: once something works, I keep making it better.
          </p>
          <p>
            I share what I learn through <Link href="/blogs" className={textLink}>blogs</Link> and community talks,
            and co-organise the Cloud Native Melbourne CNCF meetup.
          </p>
        </div>
      </Section>

      {/* ── Recognition ── */}
      <Section eyebrow="Recognition" title="Recognition">
        <ul className="space-y-3">
          {profile.recognition.map(item => (
            <li key={item.text} className="flex gap-3 text-body">
              <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>
                {item.text}
                {item.href && (
                  <>
                    {' · '}
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className={textLink}>
                      {item.linkLabel} ↗
                    </a>
                  </>
                )}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      {/* ── Connect ── */}
      <Section eyebrow="Connect" title="Say hello">
        <SocialLinks />
      </Section>
    </div>
  )
}
