import Link from 'next/link'
import { visible } from '@/lib/drafts'
import type { Pillar } from '@/data/skills'
import PillarIcon from './PillarIcon'

const TOP_TOOLS = 3

/** Home's short form of a pillar: icon, name, one-line headline, top tools. */
export default function PillarCard({ pillar }: { pillar: Pillar }) {
  const tools = visible(pillar.tools).filter(t => !t.todo).slice(0, TOP_TOOLS)
  return (
    <Link
      href={`/tech#${pillar.id}`}
      className="card group flex gap-4 p-5 transition-colors hover:border-ink/30"
    >
      <PillarIcon pillar={pillar} />
      <div className="min-w-0">
        <h3 className="font-medium text-ink">
          {pillar.name}
          <span className="ml-1 text-muted opacity-0 transition-opacity group-hover:opacity-100">→</span>
        </h3>
        <p className="mt-1 text-sm leading-snug text-body">{pillar.headline}</p>
        {tools.length > 0 && (
          <p className="mt-2 font-mono text-[0.7rem] text-muted">
            {tools.map(t => t.text).join(' · ')}
          </p>
        )}
      </div>
    </Link>
  )
}
