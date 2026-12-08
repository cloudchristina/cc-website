import { showDrafts } from '@/lib/drafts'

/** Wraps placeholder content: dashed frame + label in dev, nothing in production. */
export default function Draft({ todo, children, className = '' }: { todo?: boolean; children: React.ReactNode; className?: string }) {
  if (!todo) return <>{children}</>
  if (!showDrafts) return null
  return (
    <div className={`relative rounded-xl border border-dashed border-accent/60 bg-accent-soft/40 p-3 ${className}`}>
      <span className="absolute -top-2.5 right-3 rounded bg-accent px-1.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-wider text-paper">
        placeholder · fill me in
      </span>
      {children}
    </div>
  )
}
