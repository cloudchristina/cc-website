import Image from 'next/image'
import type { Pillar } from '@/data/skills'
import BrandIcon from './BrandIcon'

const sizes = {
  md: { box: 'h-10 w-10 rounded-[10px]', inner: 'h-6 w-6', px: 40 },
  lg: { box: 'h-14 w-14 rounded-[14px]', inner: 'h-8 w-8', px: 56 },
}

/** Pillar logo on a dark rounded tile (matching skillicons.dev's own tile). */
export default function PillarIcon({ pillar, size = 'md' }: { pillar: Pillar; size?: keyof typeof sizes }) {
  const { icon } = pillar
  const s = sizes[size]
  if (icon?.skillicons) {
    return (
      <Image
        src={`https://skillicons.dev/icons?i=${icon.skillicons}`}
        alt=""
        width={s.px}
        height={s.px}
        unoptimized
        className={`${s.box} shrink-0`}
      />
    )
  }
  return (
    <span className={`${s.box} grid shrink-0 place-items-center bg-[#242938]`}>
      {icon?.brand ? (
        <BrandIcon name={icon.brand} className={s.inner} />
      ) : icon?.src ? (
        <Image src={icon.src} alt="" width={s.px} height={s.px} unoptimized className={`${s.inner} object-contain`} />
      ) : (
        <span className="font-semibold text-white">{pillar.name.charAt(0)}</span>
      )}
    </span>
  )
}
