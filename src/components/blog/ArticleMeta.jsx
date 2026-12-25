import { formatDate } from '../../lib/format'

export default function ArticleMeta({ article, className }) {
  return (
    <p className={`flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted ${className ?? ''}`}>
      <span className="font-semibold text-charcoal">{article.author.name}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
      {article.readingMinutes && (
        <>
          <span aria-hidden="true">·</span>
          <span>{article.readingMinutes} min read</span>
        </>
      )}
    </p>
  )
}
