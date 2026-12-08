import Link from 'next/link'
import ThemeToggle from './ThemeToggle'
import SearchModal from './SearchModal'

export const navLinks = [
  { href: '/work', label: 'Work' },
  { href: '/blogs', label: 'Writing' },
  { href: '/life', label: 'Life' },
  { href: '/about', label: 'About' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
        <Link href="/" aria-label="home" className="group flex items-center gap-2 text-ink">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-ink font-serif text-sm text-paper transition-colors group-hover:bg-accent">
            C
          </span>
          <span className="hidden font-serif text-[1.05rem] sm:inline">Christina Chen</span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-2 py-1 text-sm text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
          <span className="mx-1 h-4 w-px bg-line" />
          <SearchModal />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
