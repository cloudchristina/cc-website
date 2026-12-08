import Link from 'next/link'
import { profile } from '@/data/profile'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-3xl flex-col gap-4 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          Made by hand (and with Claude) ·{' '}
          <a href={`${profile.links.github}/cc-website`} target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4 hover:text-ink">
            source
          </a>
        </p>
        <nav className="flex items-center gap-5">
          <Link href="/life" className="hover:text-ink">Life</Link>
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink">GitHub</a>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">LinkedIn</a>
          <span>© {new Date().getFullYear()}</span>
        </nav>
      </div>
    </footer>
  )
}
