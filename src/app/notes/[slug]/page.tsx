import { getAllPosts, getPostBySlug } from '@/lib/content'
import MDXContent from '@/components/MDXContent'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { formatDate } from '@/components/PostCard'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const notes = await getAllPosts('notes')
  return notes.map(n => ({ slug: n.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const notes = await getAllPosts('notes')
  const note = notes.find(n => n.slug === slug)
  if (!note) return {}
  return { title: note.title, description: note.description }
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params
  let note
  try {
    note = await getPostBySlug('notes', slug)
  } catch {
    notFound()
  }

  return (
    <div className="space-y-10">
      <header className="space-y-4 border-b border-line pb-8">
        <Link href="/life#books" className="link-arrow">← Bookshelf</Link>
        <h1 className="font-serif text-3xl leading-tight text-ink">{note.title}</h1>
        {note.description && <p className="text-lg text-muted">{note.description}</p>}
        <div className="flex flex-wrap gap-x-4 font-mono text-xs text-muted">
          <time>{formatDate(note.date, 'long')}</time>
          {note.tags.map(tag => <span key={tag}>#{tag}</span>)}
        </div>
      </header>
      <MDXContent source={note.content} />
    </div>
  )
}
