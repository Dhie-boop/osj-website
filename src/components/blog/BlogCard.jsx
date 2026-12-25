import { Link } from 'react-router'
import { categoryName } from '../../lib/blog'
import ArticleCover from './ArticleCover'
import ArticleMeta from './ArticleMeta'

/** Whole-card link pattern: the title link stretches over the card. */
export default function BlogCard({ article, headingLevel: Heading = 'h3' }) {
  return (
    <article className="card card-interactive relative flex h-full flex-col overflow-hidden">
      <div className="aspect-[16/9] border-b border-grey-100">
        <ArticleCover article={article} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold tracking-wide text-muted uppercase">{categoryName(article.category)}</p>
        <Heading className="mt-3 text-xl font-bold tracking-tight">
          <Link to={`/blog/${article.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {article.title}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-3 flex-1 leading-relaxed text-muted">{article.excerpt}</p>
        <ArticleMeta article={article} className="mt-5 border-t border-grey-100 pt-4" />
      </div>
    </article>
  )
}
