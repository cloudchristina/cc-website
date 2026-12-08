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
    <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#f3f4f6] font-semibold text-[#374151] dark:bg-[#1e293b] dark:text-[#cbd5e1]">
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
      className="group flex gap-4 rounded-xl border border-[#e5e7eb] bg-white p-5 transition-colors hover:border-[#d1d5db] dark:border-[#1e293b] dark:bg-[#131720] dark:hover:border-[#374151]"
    >
      <PillarIcon pillar={pillar} />
      <div className="min-w-0">
        <h3 className="font-semibold text-[#111827] dark:text-[#f1f5f9]">
          {pillar.name}
          <span className="ml-1 text-[#9ca3af] opacity-0 transition-opacity group-hover:opacity-100">→</span>
        </h3>
        <p className="mt-1 text-sm leading-snug text-[#4b5563] dark:text-[#94a3b8]">{pillar.headline}</p>
        {tools.length > 0 && (
          <p className="mt-2 font-mono text-[11px] text-[#9ca3af] dark:text-[#6b7280]">
            {tools.map(t => t.text).join(' · ')}
          </p>
        )}
      </div>
    </Link>
  )
}
