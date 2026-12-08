import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = { title: 'About' }

const recognition: { text: string; href?: string; linkLabel?: string }[] = [
  { text: 'AWS Community Builder' },
  { text: 'AWS Golden Jacket recipient' },
  { text: 'AWS All Builders Welcome (ABW) Grant recipient, re:Invent 2025 & 2026' },
  { text: 'Women In Digital 2026 finalist, Cloud and Infrastructure Excellence' },
  {
    text: 'Public speaker, AWS Community Day Australia 2026',
    href: 'https://www.youtube.com/watch?v=tCiEQ5YB9wo',
    linkLabel: 'Watch the recording',
  },
]

export default function AboutPage() {
  return (
    <div className="space-y-10">

      {/* ── Profile ── */}
      <div className="flex items-start gap-8">
        <Image
          src="/profile.jpeg"
          alt="Christina Chen"
          width={100}
          height={100}
          className="rounded-full object-cover ring-2 ring-[#e5e7eb] dark:ring-[#1e293b] shadow-sm shrink-0"
        />
        <div>
          <h1 className="text-3xl font-bold text-[#111827] dark:text-[#f1f5f9] mb-1">Christina Chen</h1>
          <p className="text-sm text-[#6b7280] dark:text-[#94a3b8]">AI Engineer · Builder</p>
          <p className="mt-2 font-serif text-lg text-[#374151] dark:text-[#cbd5e1]">A lifelong learner &amp; builder.</p>
        </div>
      </div>

      {/* ── Story ── */}
      <div className="space-y-4 text-[#374151] dark:text-[#cbd5e1] leading-relaxed">
        <p>
          I&apos;m a Senior Cloud Consultant at Mantel, specialising in AWS, Kubernetes, platform engineering and
          building agentic solutions. I bring five years of DevOps experience and a builder&apos;s mindset: once
          something works, I keep making it better.
        </p>
        <p>
          Before tech, I spent seven years as a Cardiac ICU registered nurse and earned two bachelor&apos;s degrees.
          That clinical grounding shapes how I build: calm under pressure, rigorous about reliability, and focused on
          the people who depend on the systems.
        </p>
        <p>
          I regularly share practical lessons from designing and building cloud platforms through technical{' '}
          <Link href="/blogs" className="underline underline-offset-2 hover:text-[#111827] dark:hover:text-white">blogs</Link>{' '}
          and community talks, and co-organise the Cloud Native Melbourne CNCF meetup to help grow the tech community.
        </p>
      </div>

      {/* ── Recognition ── */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-[#9ca3af] dark:text-[#6b7280] mb-4">
          Recognition
        </h2>
        <ul className="space-y-2 text-[#374151] dark:text-[#cbd5e1]">
          {recognition.map(item => (
            <li key={item.text} className="flex gap-3">
              <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9ca3af]" />
              <span>
                {item.text}
                {item.href && (
                  <>
                    {' · '}
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 hover:text-[#111827] dark:hover:text-white"
                    >
                      {item.linkLabel} ↗
                    </a>
                  </>
                )}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Outside work ── */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-[#9ca3af] dark:text-[#6b7280] mb-4">
          Outside work
        </h2>
        <p className="text-[#374151] dark:text-[#cbd5e1] leading-relaxed">
          Piano, chess, and running. I&apos;m a regular runner and used to run half marathons.{' '}
          <Link href="/life" className="underline underline-offset-2 hover:text-[#111827] dark:hover:text-white">More on life →</Link>
        </p>
      </section>

    </div>
  )
}
