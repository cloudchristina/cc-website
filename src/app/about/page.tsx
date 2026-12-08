import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = { title: 'About' }

const recognition = [
  'AWS Community Builder',
  'AWS Golden Jacket recipient',
  'AWS All Builders Welcome (ABW) Grant recipient, re:Invent 2025 & 2026',
  'Women In Digital 2026 finalist, Cloud and Infrastructure Excellence',
  'Public speaker, AWS Community Day Australia 2026',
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
          Christina is a Senior Cloud Consultant at Mantel, specialising in AWS, Kubernetes, platform engineering and
          building agentic solutions. She brings five years of DevOps experience and a builder&apos;s mindset: once
          something works, she keeps making it better.
        </p>
        <p>
          Before tech, she spent seven years as a Cardiac ICU registered nurse and earned two bachelor&apos;s degrees.
          That clinical grounding shapes how she builds: calm under pressure, rigorous about reliability, and focused on
          the people who depend on the systems.
        </p>
        <p>
          She regularly shares practical lessons from designing and building cloud platforms through technical{' '}
          <Link href="/blogs" className="underline underline-offset-2 hover:text-[#111827] dark:hover:text-white">blogs</Link>{' '}
          and community talks, and co-organises the Cloud Native Melbourne CNCF meetup to help grow the tech community.
        </p>
      </div>

      {/* ── Recognition ── */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-[#9ca3af] dark:text-[#6b7280] mb-4">
          Recognition
        </h2>
        <ul className="space-y-2 text-[#374151] dark:text-[#cbd5e1]">
          {recognition.map(item => (
            <li key={item} className="flex gap-3">
              <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9ca3af]" />
              {item}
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
          Piano, chess, and running. She&apos;s a regular runner who used to run half marathons.{' '}
          <Link href="/life" className="underline underline-offset-2 hover:text-[#111827] dark:hover:text-white">More on life →</Link>
        </p>
      </section>

    </div>
  )
}
