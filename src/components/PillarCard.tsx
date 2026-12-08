import Link from 'next/link'
import Image from 'next/image'
import { visible } from '@/lib/drafts'
import type { Pillar } from '@/data/skills'
import BrandIcon from './BrandIcon'

const TOP_TOOLS = 3

function PillarIcon({ pillar }: { pillar: Pillar }) {
  const { icon } = pillar
  if (icon?.skillicons) {
    return (
      <Image
        src={`https://skillicons.dev/icons?i=${icon.skillicons}`}
        alt=""
        width={40}
        height={40}
        unoptimized
        className="h-10 w-10"
      />
    )
  }
  if (icon?.brand) {
    // Same dark rounded tile skillicons uses, so all four icons line up.
    return (
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-[#242938]">
        <BrandIcon name={icon.brand} className="h-6 w-6" />
      </span>
    )
  }
  if (icon?.src) {
    return (
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-[#242938]">
        <Image src={icon.src} alt="" width={26} height={26} unoptimized className="h-[26px] w-[26px] object-contain" />
      </span>
    )
  }
  return (
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-[#242938] font-semibold text-white">
      {pillar.name.charAt(0)}
    </span>
  )
}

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
