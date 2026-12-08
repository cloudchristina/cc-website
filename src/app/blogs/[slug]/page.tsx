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
  const posts = await getAllPosts('writing')
  return posts.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const posts = await getAllPosts('writing')
  const post = posts.find(p => p.slug === slug)
  if (!post) return {}
  return { title: post.title, description: post.description }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  let post
  try {
    post = await getPostBySlug('writing', slug)
  } catch {
    notFound()
  }

  return (
    <div className="space-y-10">
      <header className="space-y-4 border-b border-line pb-8">
        <Link href="/blogs" className="link-arrow">← Writing</Link>
        <h1 className="font-serif text-3xl leading-tight text-ink sm:text-4xl">{post.title}</h1>
        {post.description && <p className="text-lg leading-relaxed text-muted">{post.description}</p>}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-muted">
          <time>{formatDate(post.date, 'long')}</time>
          {post.tags.map(tag => <span key={tag}>#{tag}</span>)}
        </div>
      </header>
      <MDXContent source={post.content} />
    </div>
  )
}
