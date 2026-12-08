import Image from 'next/image'
import { getAllPosts } from '@/lib/content'
import { profile } from '@/data/profile'
import { pillars } from '@/data/skills'
import PostCard from '@/components/PostCard'
import PillarCard from '@/components/PillarCard'
import Section from '@/components/Section'
import SocialLinks from '@/components/SocialLinks'

export default async function Home() {
  const recent = (await getAllPosts('writing')).slice(0, 3)
  const highlights = profile.recognition.filter(r => r.highlight)

  return (
    <div className="space-y-20">
      {/* ── Who ── */}
      <section className="flex flex-col-reverse gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-md">
          <p className="eyebrow">{profile.role}</p>
          <h1 className="mt-3 font-serif text-5xl leading-tight text-ink">{profile.name}</h1>
          <p className="mt-4 text-lg leading-relaxed text-body">{profile.oneLiner}</p>
          <p className="mt-2 text-sm text-muted">{profile.position}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {highlights.map(r => (
              <span key={r.text} className="chip">{r.text}</span>
            ))}
          </div>
          <div className="mt-6">
            <SocialLinks />
          </div>
        </div>
        <Image
          src="/profile.jpeg"
          alt={profile.name}
          width={176}
          height={176}
          priority
          className="h-36 w-36 shrink-0 rounded-full object-cover ring-1 ring-line sm:h-44 sm:w-44"
        />
      </section>

      {/* ── What ── */}
      <Section eyebrow="Tech" title="What I specialise in" more={{ href: '/tech', label: 'More' }}>
        <div className="grid gap-3 sm:grid-cols-2">
          {pillars.map(pillar => (
            <PillarCard key={pillar.id} pillar={pillar} />
          ))}
        </div>
      </Section>

      {/* ── Blogs ── */}
      {recent.length > 0 && (
        <Section eyebrow="Blogs" title="Recent blogs" more={{ href: '/blogs', label: 'All blogs' }}>
          <div>
            {recent.map(post => (
              <PostCard key={post.slug} post={post} basePath="blogs" />
            ))}
          </div>
        </Section>
      )}
    </div>
  )
}
