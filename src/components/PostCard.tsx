import Link from 'next/link'
import { PostMeta } from '@/lib/content'

interface Props {
  post: PostMeta
  basePath: string
  compact?: boolean
}

export function formatDate(date: string, month: 'short' | 'long' = 'short') {
  return new Date(date + 'T00:00:00').toLocaleDateString('en-AU', { year: 'numeric', month, day: 'numeric' })
}

export default function PostCard({ post, basePath, compact = false }: Props) {
  return (
    <article className="group border-b border-line py-5 last:border-0">
      <Link href={`/${basePath}/${post.slug}`} className="block">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-lg leading-snug text-ink transition-colors group-hover:text-accent">
            {post.title}
          </h3>
          <time className="shrink-0 font-mono text-xs text-muted">{formatDate(post.date)}</time>
        </div>
        {post.description && !compact && (
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{post.description}</p>
        )}
      </Link>
      {post.tags.length > 0 && !compact && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {post.tags.map(tag => (
            <span key={tag} className="font-mono text-[0.7rem] text-muted">#{tag}</span>
          ))}
        </div>
      )}
    </article>
  )
}
