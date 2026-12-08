import { MDXRemote } from 'next-mdx-remote/rsc'
import { MermaidPre } from './MDXComponents'
import remarkGfm from 'remark-gfm'

interface Props {
  source: string
}

export default function MDXContent({ source }: Props) {
  return (
    <article className="prose max-w-none prose-lg
      prose-headings:font-serif prose-headings:font-medium prose-headings:text-ink prose-headings:tracking-tight
      prose-p:text-body prose-li:text-body prose-td:text-body prose-th:text-ink
      prose-a:text-accent prose-a:underline-offset-4 hover:prose-a:underline prose-a:no-underline
      prose-strong:text-ink
      prose-code:before:content-none prose-code:after:content-none prose-code:font-mono prose-code:text-[0.85em] prose-code:text-ink
      prose-pre:bg-card prose-pre:text-body prose-pre:border prose-pre:border-line
      prose-blockquote:border-l-accent prose-blockquote:text-muted
      prose-hr:border-line prose-thead:border-line prose-tr:border-line">
      <MDXRemote
        source={source}
        components={{ pre: MermaidPre as never }}
        options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
      />
    </article>
  )
}
