import Link from 'next/link'

interface Props {
  id?: string
  eyebrow: string
  title?: string
  intro?: React.ReactNode
  more?: { href: string; label: string }
  children: React.ReactNode
}

export default function Section({ id, eyebrow, title, intro, more, children }: Props) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          {title && <h2 className="mt-1 font-serif text-2xl text-ink">{title}</h2>}
        </div>
        {more && <Link href={more.href} className="link-arrow shrink-0">{more.label} →</Link>}
      </div>
      {intro && <div className="mb-6 max-w-prose text-body leading-relaxed">{intro}</div>}
      {children}
    </section>
  )
}
