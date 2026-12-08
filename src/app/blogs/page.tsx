import { getAllPosts } from '@/lib/content'
import PostCard from '@/components/PostCard'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Writing' }

export default async function BlogsPage() {
  const posts = await getAllPosts('writing')
  return (
    <div>
      <header className="mb-10">
        <p className="eyebrow">Writing</p>
        <h1 className="mt-2 font-serif text-4xl text-ink">Things I figured out</h1>
        <p className="mt-3 max-w-prose text-body leading-relaxed">
          Notes from real work, written so the next person (often future me) doesn&apos;t have to start from zero.
        </p>
      </header>
      <div>
        {posts.map(post => <PostCard key={post.slug} post={post} basePath="blogs" />)}
        {posts.length === 0 && <p className="text-muted">No posts yet.</p>}
      </div>
    </div>
  )
}
