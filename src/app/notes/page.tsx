import { getAllPosts } from '@/lib/content'
import PostCard from '@/components/PostCard'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Notes' }

export default async function NotesPage() {
  const notes = await getAllPosts('notes')
  return (
    <div>
      <header className="mb-10">
        <p className="eyebrow">Notes</p>
        <h1 className="mt-2 font-serif text-4xl text-ink">Reading notes</h1>
        <p className="mt-3 text-body">What stuck with me from books, papers, and talks.</p>
      </header>
      {notes.map(note => <PostCard key={note.slug} post={note} basePath="notes" />)}
      {notes.length === 0 && <p className="text-muted">No notes yet.</p>}
    </div>
  )
}
