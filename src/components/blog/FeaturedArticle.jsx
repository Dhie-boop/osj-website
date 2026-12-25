import { Link } from 'react-router'
import { categoryName } from '../../lib/blog'
import Badge from '../common/Badge'
import ArticleCover from './ArticleCover'
import ArticleMeta from './ArticleMeta'

export default function FeaturedArticle({ article }) {
  return (
    <article className="card grid overflow-hidden lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className="aspect-[16/9] lg:aspect-auto lg:min-h-[22rem]">
        <ArticleCover article={article} priority />
      </div>
      <div className="flex flex-col p-7 sm:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="navy">Featured</Badge>
          <Badge>{categoryName(article.category)}</Badge>
        </div>
        <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">{article.title}</h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">{article.excerpt}</p>
        <ArticleMeta article={article} className="mt-6" />
        <Link
          to={`/blog/${article.slug}`}
          className="mt-8 inline-flex self-start rounded-full bg-navy px-5 py-3 font-semibold text-offwhite transition-colors hover:bg-navy-700"
        >
          Read article<span className="sr-only">: {article.title}</span>
        </Link>
      </div>
    </article>
  )
}
